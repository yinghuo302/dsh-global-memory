import { promises as fs, constants } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';

export const ROOT = path.join(os.homedir(), '.llm-mem');
const LIMIT = 2048;
const TOPIC_LIMIT = 256 * 1024;
const hash = s => crypto.createHash('sha256').update(s).digest('hex');

export function createStore(root = ROOT) {
  root = path.resolve(root);
  function resolve(id) {
    if (id === 'Memory' || id === 'User') return { file: path.join(root, `${id}.md`), limit: LIMIT };
    if (typeof id !== 'string' || !/^topics\/(?:[\p{L}\p{N}_-]+\/)*[\p{L}\p{N}_-]+$/u.test(id) || id.length > 240) throw new Error('id must be Memory, User, or topics/<topic>[/<subtopic>] (letters, numbers, _ and - only)');
    return { file: path.join(root, `${id}.md`), limit: TOPIC_LIMIT };
  }
  async function noLinks(file, create = false) {
    // lstat each component, including the root; never follow user-controlled symlinks.
    const rel = path.relative(root, file);
    if (rel.startsWith('..') || path.isAbsolute(rel)) throw new Error('invalid path');
    const parts = [root, ...rel.split(path.sep).filter(Boolean)];
    let current = parts[0];
    for (let i = 0; i < parts.length; i++) {
      if (i) current = path.join(current, parts[i]);
      const isLast = i === parts.length - 1;
      let stat;
      try { stat = await fs.lstat(current); } catch (e) {
        if (e.code !== 'ENOENT') throw e;
        if (create && !isLast) { await fs.mkdir(current, { mode: 0o700 }); stat = await fs.lstat(current); }
        else return;
      }
      if (stat.isSymbolicLink()) throw new Error('symbolic links are not allowed in memory paths');
      if (!isLast && !stat.isDirectory()) throw new Error('memory parent is not a directory');
      if (isLast && !stat.isFile()) throw new Error('memory is not a regular file');
    }
  }
  async function read(id) {
    const {file} = resolve(id); await noLinks(file);
    try {
      const fd = await fs.open(file, constants.O_RDONLY | constants.O_NOFOLLOW);
      try { const content = await fd.readFile('utf8'); return { id, content, bytes: Buffer.byteLength(content), revision: hash(content) }; } finally { await fd.close(); }
    } catch (e) { if (e.code === 'ENOENT') return { id, content: '', bytes: 0, revision: hash(''), exists: false }; throw e; }
  }
  async function list() {
    const ids = [];
    for (const id of ['Memory', 'User']) { const data = await read(id); if (data.exists !== false) ids.push(id); }
    async function walk(dir, prefix, depth) {
      if (depth > 16) return;
      try { await noLinks(path.join(dir, '__probe__')); } catch (e) { if (e.code === 'ENOENT') return; throw e; }
      let entries; try { entries = await fs.readdir(dir, { withFileTypes: true }); } catch (e) { if (e.code === 'ENOENT') return; throw e; }
      for (const ent of entries.sort((a,b) => a.name.localeCompare(b.name))) {
        if (ent.isSymbolicLink()) continue;
        const id = `${prefix}/${ent.name.replace(/\.md$/, '')}`;
        if (ent.isDirectory() && /^[\p{L}\p{N}_-]+$/u.test(ent.name)) await walk(path.join(dir, ent.name), id, depth + 1);
        else if (ent.isFile() && /^[\p{L}\p{N}_-]+\.md$/u.test(ent.name)) ids.push(id);
      }
    }
    await walk(path.join(root, 'topics'), 'topics', 0); return ids;
  }
  async function write(id, content, revision) {
    const {file, limit} = resolve(id);
    if (typeof content !== 'string') throw new Error('content must be a string');
    const bytes = Buffer.byteLength(content);
    if (bytes > limit) throw new Error(`${id} exceeds ${limit} UTF-8 bytes (${bytes} bytes)`);
    if (typeof revision !== 'string') throw new Error('revision is required; read the memory before writing');
    await noLinks(file, true);
    const lock = `${file}.lock`; let fd;
    try { fd = await fs.open(lock, 'wx', 0o600); } catch (e) { if (e.code === 'EEXIST') throw new Error('memory is being written; retry later'); throw e; }
    let tmp;
    try {
      const old = await read(id); if (revision !== old.revision) throw new Error('revision conflict; read again before writing');
      tmp = `${file}.${crypto.randomUUID()}.tmp`;
      await fs.writeFile(tmp, content, { mode: 0o600, flag: 'wx' });
      await fs.rename(tmp, file); tmp = undefined;
      return { id, bytes, revision: hash(content) };
    } finally { if (tmp) await fs.unlink(tmp).catch(() => {}); await fd.close(); await fs.unlink(lock).catch(() => {}); }
  }
  async function remove(id, revision) {
    const { file } = resolve(id);
    if (typeof revision !== 'string' || !revision) throw new Error('revision is required; read the memory before deleting');
    const before = await read(id);
    if (before.exists === false) throw new Error('memory does not exist');
    const lock = `${file}.lock`; let fd;
    try { fd = await fs.open(lock, 'wx', 0o600); } catch (e) { if (e.code === 'EEXIST') throw new Error('memory is being written; retry later'); throw e; }
    try {
      const current = await read(id);
      if (current.exists === false || revision !== current.revision) throw new Error('revision conflict; read again before deleting');
      await noLinks(file);
      await fs.unlink(file);
      return { id, deleted: true, revision: hash('') };
    } finally { await fd.close(); await fs.unlink(lock).catch(() => {}); }
  }
  async function search(query, limit = 20) {
    if (typeof query !== 'string' || !query.trim()) throw new Error('query must be nonempty');
    limit = Math.min(Math.max(Number.isInteger(limit) ? limit : 20, 1), 50);
    const results = []; const needle = query.toLocaleLowerCase(); let total = 0;
    for (const id of await list()) {
      const data = await read(id); const lines = data.content.split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) if (lines[i].toLocaleLowerCase().includes(needle) || (i === 0 && id.toLocaleLowerCase().includes(needle))) {
        total++; if (results.length < limit) results.push({id, line: i + 1, excerpt: lines[i].slice(0, 240)});
      }
    }
    return { results, total, truncated: total > results.length };
  }
  return { read, write, delete: remove, list, search };
}
