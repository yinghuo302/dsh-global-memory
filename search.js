// Local, on-demand lexical retrieval. Markdown remains the only source of truth.
const normalize = text => text.normalize('NFKC').toLowerCase();
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
function tokens(text) {
  const pieces = normalize(text).match(/[\p{L}\p{N}_]+/gu) || [];
  const out = [];
  for (const piece of pieces) {
    // Keep identifiers intact, but index adjacent CJK characters without a dictionary.
    for (const part of piece.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]+|[^\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]+/gu) || []) {
      if (!CJK.test(part)) { out.push(part); continue; }
      const chars = Array.from(part);
      if (chars.length === 1) out.push(part);
      else for (let i = 0; i < chars.length - 1; i++) out.push(chars[i] + chars[i + 1]);
    }
  }
  return out;
}
function chunks(id, content) {
  const out = []; let heading = ''; let rows = [];
  function flush() {
    if (!rows.length) return;
    const text = rows.map(row => row.text).join('\n');
    out.push({ id, heading, rows, text, terms: tokens(text) }); rows = [];
  }
  for (const [index, line] of content.split(/\r?\n/).entries()) {
    if (/^\s{0,3}#{1,6}\s+/.test(line)) { flush(); heading = line.replace(/^\s{0,3}#{1,6}\s+/, '').trim(); rows.push({ line: index + 1, text: line }); continue; }
    if (!line.trim()) { flush(); continue; }
    // Long single lines are split with overlap so a hit near the end remains discoverable.
    for (let offset = 0; offset < line.length || offset === 0; offset += 896) {
      rows.push({ line: index + 1, text: line.slice(offset, offset + 1024) });
      if (rows.length >= 12 || rows.reduce((n, row) => n + row.text.length, 0) >= 1600) flush();
      if (offset + 1024 >= line.length) break;
    }
  }
  flush();
  if (!out.length) out.push({ id, heading: '', rows: [{ line: 1, text: '' }], text: '', terms: [] });
  return out;
}
function excerpt(text, query, words) {
  const haystack = normalize(text);
  let at = haystack.indexOf(query);
  if (at < 0) at = words.map(word => haystack.indexOf(word)).find(index => index >= 0) ?? 0;
  const start = Math.max(0, at - 70), end = Math.min(text.length, start + 240);
  return `${start ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;
}
export async function searchMarkdown(store, query, limit = 20, offset = 0) {
  if (typeof query !== 'string' || !query.trim()) throw new Error('query must be nonempty');
  if (query.length > 512) throw new Error('query must be at most 512 characters');
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) throw new Error('limit must be an integer between 1 and 50');
  if (!Number.isSafeInteger(offset) || offset < 0) throw new Error('offset must be a non-negative safe integer');
  const needle = normalize(query.trim());
  const words = [...new Set(tokens(query))].slice(0, 32);
  const docs = [];
  for (const id of await store.list()) {
    const data = await store.read(id);
    if (data.exists !== false) docs.push(...chunks(id, data.content));
  }
  const n = docs.length, avg = docs.reduce((sum, doc) => sum + doc.terms.length, 0) / Math.max(n, 1) || 1;
  const dfs = new Map(words.map(word => [word, docs.reduce((count, doc) => count + Number(doc.terms.includes(word)), 0)]));
  const hits = [];
  for (const doc of docs) {
    const body = normalize(doc.text), path = normalize(doc.id), heading = normalize(doc.heading);
    const phrase = body.includes(needle), pathPhrase = path.includes(needle), headingPhrase = heading.includes(needle);
    let matched = 0, lexical = 0;
    const counts = new Map(); for (const term of doc.terms) counts.set(term, (counts.get(term) || 0) + 1);
    for (const word of words) {
      const tf = counts.get(word) || 0;
      if (tf || path.includes(word) || heading.includes(word)) matched++;
      if (tf) { const idf = Math.log(1 + (n - dfs.get(word) + .5) / (dfs.get(word) + .5)); lexical += idf * tf * 2.2 / (tf + 1.2 * (.25 + .75 * doc.terms.length / avg)); }
    }
    if (!phrase && !pathPhrase && !headingPhrase && (!words.length || matched / words.length < .5)) continue;
    const score = lexical + (phrase ? 5 : 0) + (pathPhrase ? 7 : 0) + (headingPhrase ? 3 : 0) + (words.length ? 2 * matched / words.length : 0);
    const row = doc.rows.find(row => normalize(row.text).includes(needle)) || doc.rows.find(row => words.some(word => normalize(row.text).includes(word))) || doc.rows[0];
    hits.push({ id: doc.id, line: row.line, excerpt: excerpt(row.text, needle, words), score: Number(score.toFixed(4)) });
  }
  hits.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id) || a.line - b.line);
  const next = offset + limit;
  return { results: hits.slice(offset, next), total: hits.length, offset, limit, truncated: next < hits.length, nextOffset: next < hits.length ? next : null };
}
