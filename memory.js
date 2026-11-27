export const description = 'Manage durable global memories shared across workspaces. Store project-specific context as Markdown handoff documents in that workspace instead. Never store secrets or sensitive personal information without explicit user consent. Search before creating duplicates; keep Memory and User concise.';
export const parameters = { type: 'object', properties: {
  action: { type: 'string', enum: ['list', 'search', 'read', 'write', 'delete'], description: 'List IDs, search, read, replace, or permanently delete one memory.' },
  id: { type: 'string', description: 'For read/write/delete: Memory, User, or topics/<topic>[/<subtopic>]. Memory and User are limited to 2048 UTF-8 bytes.' },
  query: { type: 'string', description: 'For search: case-insensitive literal text.' },
  limit: { type: 'integer', minimum: 1, maximum: 50, description: 'Maximum search matches; defaults to 20.' },
  content: { type: 'string', description: 'For write: complete replacement Markdown.' },
  revision: { type: 'string', description: 'For write/delete: revision from a preceding read; prevents overwriting or deleting changed content.' }
}, required: ['action'], additionalProperties: false };
export async function memoryOperation(store, args) {
  if (!args || typeof args !== 'object' || Array.isArray(args)) throw new Error('arguments must be an object');
  const allowed = new Set(Object.keys(parameters.properties));
  if (Object.keys(args).some(key => !allowed.has(key))) throw new Error('unknown argument');
  if (args.action === 'list') return { ids: await store.list() };
  if (args.action === 'read') return store.read(args.id);
  if (args.action === 'write') return store.write(args.id, args.content, args.revision);
  if (args.action === 'delete') return store.delete(args.id, args.revision);
  if (args.action === 'search') return store.search(args.query, args.limit);
  throw new Error('unknown action');
}
export function nativeTool(store) {
  return {
    name: 'memory', description, parameters,
    output: { schema: { type: 'object', additionalProperties: true }, render: (_args, value) => [{ type: 'text', text: JSON.stringify(value) }] },
    execute: args => memoryOperation(store, args),
    isConcurrencySafe: args => args?.action !== 'write' && args?.action !== 'delete',
  };
}
