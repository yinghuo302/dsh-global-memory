import { test } from 'node:test';
import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createStore } from '../store.js';

test('read, write, search, hierarchy and optimistic concurrency', async t => {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'dsh-memory-test-'));
  t.after(() => fs.rm(tmp, { recursive: true, force: true }));
  const s = createStore(path.join(tmp, 'memory'));
  assert.deepEqual(await s.list(), []);
  const initial = await s.read('Memory'); assert.equal(initial.exists, false);
  await s.write('Memory', '# 常用\nhello', initial.revision);
  await assert.rejects(s.write('Memory', 'other', initial.revision), /revision conflict/);
  const first = await s.read('topics/技术/偏好');
  await s.write(first.id, '# TypeScript\nHELLO', first.revision);
  assert.deepEqual(await s.list(), ['Memory', 'topics/技术/偏好']);
  assert.equal((await s.search('hello')).total, 2);
  assert.equal((await s.search('hello', 1)).truncated, true);
  await assert.rejects(s.write('User', '中'.repeat(683), (await s.read('User')).revision), /2048/);
  await assert.rejects(s.read('topics/../User'), /id must/);
  await assert.rejects(s.write('User', 'text'), /revision is required/);
  await fs.symlink(path.join(tmp, 'elsewhere'), path.join(tmp, 'memory', 'topics', 'evil'));
  await assert.rejects(s.read('topics/evil/file'), /symbolic links/);
});
