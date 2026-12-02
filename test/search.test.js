import { test } from 'node:test';
import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createStore } from '../store.js';
import { apply } from '../index.js';

test('ranked search finds multiword, CJK, path, heading and late-line hits', async t => {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'global-search-'));
  t.after(() => fs.rm(tmp, { recursive: true, force: true }));
  const s = createStore(path.join(tmp, 'mem'));
  async function put(id, content) { await s.write(id, content, (await s.read(id)).revision); }
  await put('topics/dev/typescript', '# TypeScript\nPrefer strict checks\nand type safety.\n\nUse readable names.');
  await put('topics/language', '# 用户偏好\n用户使用中文交流。\n请优先中文回答。');
  await put('topics/random', 'typescript appears once.\n\nA long prefix: ' + 'x'.repeat(1800) + ' targetphrase end');
  const terms = await s.search('strict safety'); assert.equal(terms.results[0].id, 'topics/dev/typescript');
  assert.equal((await s.search('中文回答')).results[0].id, 'topics/language');
  assert.equal((await s.search('用户偏好')).results[0].id, 'topics/language');
  assert.equal((await s.search('topics/dev/typescript')).results[0].id, 'topics/dev/typescript');
  const late = (await s.search('targetphrase')).results[0]; assert.equal(late.id, 'topics/random'); assert.match(late.excerpt, /targetphrase/); assert.equal(late.line, 3);
  assert.equal((await s.search('no_such_token')).total, 0);
  await assert.rejects(s.search('x'.repeat(513)), /512/);
  const full = await s.search('typescript', 50);
  const limited = await s.search('typescript', 1); assert.equal(limited.results.length, 1); assert.equal(limited.truncated, true); assert.equal(limited.nextOffset, 1);
  const next = await s.search('typescript', 1, limited.nextOffset); assert.deepEqual(next.results[0], full.results[1]); assert.equal(next.offset, 1);
  const after = await s.search('typescript', 1, full.total); assert.deepEqual(after.results, []); assert.equal(after.nextOffset, null); assert.equal(after.truncated, false);
  await assert.rejects(s.search('typescript', 0), /limit/); await assert.rejects(s.search('typescript', 51), /limit/);
  await assert.rejects(s.search('typescript', 1, -1), /offset/); await assert.rejects(s.search('typescript', 1, 1.5), /offset/);
  const item = await s.read('topics/language'); await s.write(item.id, '改变后的信息', item.revision);
  assert.equal((await s.search('中文回答')).results.length, 0);
  const updated = await s.read(item.id); await s.delete(item.id, updated.revision);
  assert.equal((await s.search('改变后的信息')).results.length, 0);
});

test('prompt section follows scoped native-tool visibility', () => {
  let section, tool; const hidden = {}; const disposed = [];
  const ctx = {
    effect(fn) { const stop = fn(); if (stop) disposed.push(stop); },
    tools: { register(value) { tool = value; return () => {}; }, get(name, scope) { return name === 'global_memory' && scope !== hidden ? tool : undefined; } },
    inject(names, fn) { if (names[0] === 'systemPrompt') fn(this); },
    systemPrompt: { section(value) { section = value; return () => {}; } },
  };
  apply(ctx);
  assert.equal(tool.name, 'global_memory');
  assert.match(section.text({}), /proactively search/);
  assert.match(section.text({}), /workspace/);
  assert.equal(section.text({ scope: hidden }), '');
  assert.equal(section.interpolate, false);
  assert.equal(disposed.length, 2);
});
