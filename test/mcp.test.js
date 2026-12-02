import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

test('stdio MCP lists exactly one tool and persists Markdown', async t => {
  const home = await fs.mkdtemp(path.join(os.tmpdir(), 'memory-mcp-test-'));
  const script = fileURLToPath(new URL('../server.js', import.meta.url));
  const child = spawn(process.execPath, [script], { env: { ...process.env, HOME: home }, stdio: ['pipe', 'pipe', 'pipe'] });
  const lines = readline.createInterface({ input: child.stdout })[Symbol.asyncIterator]();
  t.after(async () => { child.stdin.end(); await new Promise(resolve => child.once('close', resolve)); await fs.rm(home, { recursive: true, force: true }); });
  let id = 0;
  async function rpc(method, params = {}) {
    child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: ++id, method, params }) + '\n');
    const item = await lines.next(); const response = JSON.parse(item.value); assert.equal(response.id, id); return response.result;
  }
  const init = await rpc('initialize', { protocolVersion: '2025-03-26' }); assert.equal(init.serverInfo.name, 'global-memory');
  const tools = await rpc('tools/list'); assert.deepEqual(tools.tools.map(x => x.name), ['global_memory']);
  async function call(args) { const r = await rpc('tools/call', { name: 'global_memory', arguments: args }); assert.notEqual(r.isError, true); return JSON.parse(r.content[0].text); }
  const initial = await call({action:'read', id:'Memory'});
  await call({action:'write', id:'Memory', content:'# Test', revision:initial.revision});
  assert.equal((await call({action:'read', id:'Memory'})).content, '# Test');
  assert.equal(await fs.readFile(path.join(home, '.llm-mem', 'Memory.md'), 'utf8'), '# Test');
  assert.equal(tools.tools[0].inputSchema.properties.offset.minimum, 0);
  const search = await call({ action: 'search', query: 'Test', limit: 1, offset: 0 });
  assert.equal(search.results[0].id, 'Memory'); assert.equal(search.offset, 0); assert.equal(search.limit, 1);
  const current = await call({ action: 'read', id: 'Memory' });
  assert.equal((await call({ action: 'delete', id: 'Memory', revision: current.revision })).deleted, true);
  assert.equal((await call({ action: 'read', id: 'Memory' })).exists, false);
});
