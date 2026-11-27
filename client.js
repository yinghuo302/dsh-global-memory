window.__ModuleLoader__.load({
  id: '@local/dsh-global-memory',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const dict = {
      en: { title: 'Global memory', note: 'Markdown memories shared across workspaces. Memory and User are limited to 2 KiB each.', refresh: 'Refresh', loading: 'Loading…', empty: 'No memories yet.', select: 'Select a memory', bytes: 'bytes', error: 'Could not load memories' },
      zh: { title: '全局记忆', note: '跨工作区共享的 Markdown 记忆；热记忆和用户画像各限 2 KiB。', refresh: '刷新', loading: '正在加载…', empty: '暂无记忆。', select: '请选择一条记忆', bytes: '字节', error: '无法加载记忆' },
    };
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register('globalMemory', 'en', dict.en));
        ctx.effect(() => ctx.locale.register('globalMemory', 'zh', dict.zh));
        const t = ctx.locale.bind('globalMemory');
        function Page() {
          React.useSyncExternalStore(ctx.locale.subscribe.bind(ctx.locale), ctx.locale.getSnapshot.bind(ctx.locale));
          const [files, setFiles] = React.useState([]), [selected, setSelected] = React.useState(''), [error, setError] = React.useState(''), [loading, setLoading] = React.useState(true);
          const load = React.useCallback(async () => {
            setLoading(true); setError('');
            try {
              const response = await fetch('/api/global-memory', { credentials: 'same-origin', cache: 'no-store' });
              const body = await response.json(); if (!response.ok) throw new Error(body.error || response.statusText);
              setFiles(body.files); setSelected(old => body.files.some(x => x.id === old) ? old : body.files[0]?.id || '');
            } catch (e) { setError(String(e.message || e)); } finally { setLoading(false); }
          }, []);
          React.useEffect(() => { void load(); }, [load]);
          const file = files.find(x => x.id === selected);
          return h('div', { style: { padding: '24px', color: 'var(--dsw-alias-label-primary)', maxWidth: 960 } },
            h('h2', null, t('title')),
            h('p', { style: { color: 'var(--dsw-alias-label-secondary)' } }, t('note')),
            h('button', { type: 'button', onClick: load, disabled: loading, style: { padding: '6px 12px', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 6, background: 'var(--dsw-alias-bg-layer-1)', color: 'inherit', cursor: 'pointer' } }, t('refresh')),
            error && h('p', { role: 'alert', style: { color: 'var(--dsw-alias-state-error-primary)' } }, `${t('error')}: ${error}`),
            loading && h('p', null, t('loading')),
            !loading && !error && !files.length && h('p', null, t('empty')),
            files.length > 0 && h('div', { style: { display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 18 } },
              h('nav', { 'aria-label': t('title'), style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 180, maxWidth: 300 } }, ...files.map(x => h('button', { key: x.id, type: 'button', onClick: () => setSelected(x.id), 'aria-current': selected === x.id ? 'true' : undefined, style: { textAlign: 'left', overflowWrap: 'anywhere', padding: 8, border: '1px solid var(--dsw-alias-border-l1)', borderRadius: 6, color: 'inherit', background: selected === x.id ? 'var(--dsw-alias-bg-layer-2)' : 'var(--dsw-alias-bg-layer-1)', cursor: 'pointer' } }, x.id))),
              h('section', { style: { flex: '1 1 300px', minWidth: 0 } }, file ? h(React.Fragment, null, h('h3', null, file.id), h('p', { style: { color: 'var(--dsw-alias-label-secondary)' } }, `${file.bytes} ${t('bytes')}`), h('pre', { style: { whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', padding: 16, borderRadius: 8, border: '1px solid var(--dsw-alias-border-l1)', background: 'var(--dsw-alias-bg-layer-1)', font: 'inherit' } }, file.content)) : t('select'))));
        }
        ctx.slots.inject('settings.section', () => ctx.slots.register({ name: 'settings.section', id: 'global-memory', order: 17, label: () => t('title') }, Page));
      },
    };
  },
});
