import { createStore } from './store.js';
import { memoryOperation, nativeTool, guidance } from './memory.js';

export const inject = ['tools'];
export function memoryRoute(store) {
  return {
    path: '/api/global-memory', methods: ['GET', 'POST'], requestBody: 'buffered',
    async fetch(request) {
      try {
        if (request.method === 'GET') {
          const ids = await store.list();
          const all = ['Memory', 'User', ...ids.filter(id => id !== 'Memory' && id !== 'User')];
          const files = [];
          for (const id of all) files.push(await memoryOperation(store, { action: 'read', id }));
          return Response.json({ files }, { headers: { 'Cache-Control': 'no-store' } });
        }
        const body = await request.text();
        if (Buffer.byteLength(body) > 1024 * 1024) return Response.json({ error: 'Request too large' }, { status: 413 });
        const args = JSON.parse(body);
        if (args?.action !== 'write' && args?.action !== 'delete') return Response.json({ error: 'Only write or delete is allowed' }, { status: 400 });
        const result = await memoryOperation(store, args);
        return Response.json(result, { headers: { 'Cache-Control': 'no-store' } });
      } catch (error) {
        const message = String(error.message || error);
        return Response.json({ error: message }, { status: /revision conflict|being written/.test(message) ? 409 : 400, headers: { 'Cache-Control': 'no-store' } });
      }
    },
  };
}
export function apply(ctx) {
  const store = createStore();
  ctx.effect(() => ctx.tools.register(nativeTool(store)));
  ctx.inject(['systemPrompt'], child => child.effect(() => child.systemPrompt.section({
    name: 'tool:global-memory', order: 500, interpolate: false,
    text: context => ctx.tools.get('global_memory', context.scope) ? guidance : '',
  })));
  ctx.inject(['connection'], child => child.effect(() => child.connection.fetch.register(memoryRoute(store))));
}
