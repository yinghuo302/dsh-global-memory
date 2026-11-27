import { test } from 'node:test';
import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createStore } from '../store.js';
import { nativeTool, memoryOperation } from '../memory.js';
import { memoryRoute } from '../index.js';

test('native tool and web editing share revisions, limits, and failures', async t => {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'memory-native-'));
  t.after(() => fs.rm(tmp, { recursive: true, force: true }));
  const store = createStore(path.join(tmp, 'mem')); const tool = nativeTool(store); const route = memoryRoute(store);
  assert.equal(tool.name, 'memory');
  const initial = await tool.execute({ action: 'read', id: 'Memory' });
  const request = data => new Request('http://local/api/global-memory', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  const web = await route.fetch(request({ action: 'write', id: 'Memory', content: '# UI', revision: initial.revision }));
  assert.equal(web.status, 200); assert.equal((await tool.execute({ action: 'read', id: 'Memory' })).content, '# UI');
  const conflict = await route.fetch(request({ action: 'write', id: 'Memory', content: 'lost', revision: initial.revision })); assert.equal(conflict.status, 409);
  await assert.rejects(tool.execute({ action: 'write', id: 'Memory', content: 'lost', revision: initial.revision }), /revision conflict/);
  const revision = (await memoryOperation(store, { action: 'read', id: 'Memory' })).revision;
  assert.equal((await route.fetch(request({ action: 'write', id: 'Memory', content: '中'.repeat(683), revision }))).status, 400);
  await assert.rejects(tool.execute({ action: 'write', id: 'Memory', content: '中'.repeat(683), revision }), /2048/);
  const list = await (await route.fetch(new Request('http://local/api/global-memory'))).json();
  assert.deepEqual(list.files.map(x => x.id), ['Memory', 'User']); assert.equal(list.files[0].content, '# UI');
  assert.equal((await route.fetch(request({ action: 'list' }))).status, 400);
});
