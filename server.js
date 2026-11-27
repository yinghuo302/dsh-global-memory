#!/usr/bin/env node
import readline from 'node:readline';
import { createStore } from './store.js';
import { description, parameters as schema, memoryOperation } from './memory.js';

const store = createStore();
async function call(p) {
  if (!p || typeof p !== 'object' || p.name !== 'memory') throw new Error('unknown tool');
  return memoryOperation(store, p.arguments ?? {});
}
async function handle(message) {
  const { id, method, params } = message;
  if (id === undefined) return;
  let result;
  if (method === 'initialize') result = { protocolVersion: params?.protocolVersion || '2025-03-26', capabilities: { tools: {} }, serverInfo: { name: 'global-memory', version: '1.0.0' }, instructions: 'Use memory only for information needed across workspaces. Store workspace-specific handoff context as Markdown within that workspace.' };
  else if (method === 'ping') result = {};
  else if (method === 'tools/list') result = { tools: [{ name: 'memory', description, inputSchema: schema }] };
  else if (method === 'tools/call') {
    try { result = { content: [{ type: 'text', text: JSON.stringify(await call(params)) }] }; }
    catch (e) { result = { isError: true, content: [{ type: 'text', text: String(e.message || e) }] }; }
  } else { process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found' } }) + '\n'); return; }
  process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result }) + '\n');
}
const lines = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
for await (const line of lines) {
  try { await handle(JSON.parse(line)); } catch (e) { process.stderr.write(`memory server: ${e.message}\n`); }
}
