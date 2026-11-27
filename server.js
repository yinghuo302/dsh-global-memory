#!/usr/bin/env node
import readline from 'node:readline';
import { createStore } from './store.js';

const store = createStore();
const description = 'Manage durable global memories shared across workspaces. Only store information genuinely useful across workspaces; save project-specific context as Markdown handoff documents in that workspace instead. Never store secrets or sensitive personal information without explicit user consent. Actions: list IDs; search text; read an ID (returns revision); write replaces Markdown content and requires the revision returned by read. IDs are Memory (hot memory, max 2048 UTF-8 bytes), User (user profile, max 2048 UTF-8 bytes), or topics/<topic>[/<subtopic>]. Search before creating duplicates; keep the two hot files concise.';
const schema = { type: 'object', properties: {
  action: { type: 'string', enum: ['list', 'search', 'read', 'write'], description: 'Operation to perform.' },
  id: { type: 'string', description: 'Required for read and write: Memory, User, or topics/<topic>[/<subtopic>].' },
  query: { type: 'string', description: 'Required for search; case-insensitive literal text.' },
  limit: { type: 'integer', minimum: 1, maximum: 50, description: 'Maximum search matches, default 20.' },
  content: { type: 'string', description: 'Required for write: complete replacement Markdown, not a patch.' },
  revision: { type: 'string', description: 'Required for write: revision returned by a preceding read; prevents lost updates.' }
}, required: ['action'], additionalProperties: false };
async function call(p) {
  if (!p || typeof p !== 'object' || p.name !== 'memory') throw new Error('unknown tool');
  const a = p.arguments ?? {};
  if (a.action === 'list') return { ids: await store.list() };
  if (a.action === 'read') return store.read(a.id);
  if (a.action === 'write') return store.write(a.id, a.content, a.revision);
  if (a.action === 'search') return store.search(a.query, a.limit);
  throw new Error('unknown action');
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
