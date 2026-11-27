import { createStore } from './store.js';

export const inject = ['connection'];
export function apply(ctx) {
  const store = createStore();
  ctx.effect(() => ctx.connection.fetch.register({
    path: '/api/global-memory', methods: ['GET'], requestBody: 'buffered',
    async fetch() {
      try {
        const ids = await store.list();
        const files = [];
        for (const id of ids) files.push(await store.read(id));
        return Response.json({ files }, { headers: { 'Cache-Control': 'no-store' } });
      } catch (error) { return Response.json({ error: String(error.message || error) }, { status: 500 }); }
    },
  }));
}
