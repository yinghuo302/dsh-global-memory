window.__ModuleLoader__.load({
  id: '@local/dsh-global-memory',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const dictionaries = {
      en: { title: 'Global memory', refresh: 'Refresh', loading: 'Loading memories…', library: 'MEMORY LIBRARY', pinned: 'ESSENTIALS', topics: 'TOPICS', search: 'Filter memories', noTopics: 'No topic memories yet', select: 'Select a memory to begin', hot: 'Hot memory', user: 'User profile', topic: 'Topic memory', hotDesc: 'Always-relevant context', userDesc: 'Your preferences and profile', topicDesc: 'Shared knowledge by topic', empty: 'This memory is empty. Add something worth remembering.', editor: 'MARKDOWN EDITOR', save: 'Save changes', saving: 'Saving…', saved: 'Saved', unsaved: 'Unsaved changes', discard: 'Discard unsaved changes?', reload: 'Reload from disk', bytes: 'bytes', limit: 'Limit', error: 'Something went wrong', conflict: 'This memory changed elsewhere. Your draft is preserved; copy it before reloading.', newTopic: 'New topic', newPlaceholder: 'e.g. development/typescript', create: 'Create', cancel: 'Cancel', invalid: 'Use letters, numbers, _ or - in each topic segment.', path: 'Shared across workspaces', selectHint: 'Choose an item from the library.', topicEmpty: 'No matching memories', close: 'Close', delete: 'Delete', deleting: 'Deleting…', deleteConfirm: 'Permanently delete this memory? This cannot be undone.', deleteDraft: 'The unsaved draft will also be discarded.' },
      zh: { title: '全局记忆', refresh: '刷新', loading: '正在加载记忆…', library: '记忆库', pinned: '核心记忆', topics: '主题记忆', search: '筛选记忆', noTopics: '还没有主题记忆', select: '选择一条记忆开始', hot: '热记忆', user: '用户画像', topic: '主题记忆', hotDesc: '始终重要的背景信息', userDesc: '你的偏好与个人画像', topicDesc: '按主题组织的共享知识', empty: '这条记忆还是空的，写下一些值得记住的内容。', editor: 'MARKDOWN 编辑器', save: '保存修改', saving: '正在保存…', saved: '已保存', unsaved: '有未保存的修改', discard: '放弃尚未保存的修改吗？', reload: '从磁盘重新加载', bytes: '字节', limit: '上限', error: '操作失败', conflict: '这条记忆已在别处被修改。草稿仍然保留；请先复制草稿再重新加载。', newTopic: '新建主题', newPlaceholder: '例如 development/typescript', create: '创建', cancel: '取消', invalid: '主题的每一层只能包含字母、数字、下划线或短横线。', path: '跨工作区共享', selectHint: '从左侧记忆库选择一条记忆。', topicEmpty: '没有匹配的记忆', close: '关闭', delete: '删除记忆', deleting: '正在删除…', deleteConfirm: '确定永久删除这条记忆吗？此操作无法撤销。', deleteDraft: '未保存的草稿也会丢失。' },
    };
    Object.assign(dictionaries.en, { hideLibrary: 'Hide memory library', showLibrary: 'Show memory library', edit: 'Edit', preview: 'Preview', previewEmpty: 'Nothing to preview' });
    Object.assign(dictionaries.zh, { hideLibrary: '隐藏记忆侧栏', showLibrary: '显示记忆侧栏', edit: '编辑', preview: '预览', previewEmpty: '没有可预览的内容' });
    const css = `
.gm-page{height:100%;min-height:0;display:flex;flex-direction:column;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-family:inherit}
.gm-page *{box-sizing:border-box}.gm-header{padding:28px 36px 24px;border-bottom:1px solid var(--dsw-alias-border-l1);display:flex;align-items:center;justify-content:space-between;gap:20px}.gm-eyebrow,.gm-section,.gm-caption{font-size:11px;letter-spacing:.1em;font-weight:700;color:var(--dsw-alias-label-secondary)}.gm-title{margin:7px 0 6px;font-size:25px;line-height:1.25;letter-spacing:-.02em}.gm-subtitle{margin:0;color:var(--dsw-alias-label-secondary);font-size:13px}.gm-body{display:flex;flex:1;min-height:0}.gm-sidebar{width:272px;flex:none;border-right:1px solid var(--dsw-alias-border-l1);padding:24px 16px;overflow:auto}.gm-library{display:flex;justify-content:space-between;align-items:center;padding:0 8px 15px}.gm-section{margin:24px 8px 9px}.gm-search,.gm-input{width:100%;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:8px;color:inherit;font:inherit;font-size:13px;padding:10px 12px;outline:none}.gm-search:focus,.gm-input:focus,.gm-textarea:focus{border-color:var(--dsw-alias-brand-primary)}.gm-list{display:flex;flex-direction:column;gap:4px}.gm-item{width:100%;display:flex;align-items:center;gap:11px;text-align:left;border:1px solid transparent;border-radius:9px;padding:10px;color:inherit;background:transparent;cursor:pointer;font:inherit}.gm-item:hover{background:var(--dsw-alias-bg-layer-1)}.gm-item[aria-current=true]{background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-border-l1)}.gm-item-icon,.gm-doc-icon{display:grid;place-items:center;flex:none;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-brand-primary)}.gm-item-icon{width:34px;height:34px}.gm-item-main{min-width:0}.gm-item-name{font-size:13px;font-weight:600;overflow-wrap:anywhere}.gm-item-desc{font-size:11px;color:var(--dsw-alias-label-secondary);margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gm-muted{font-size:12px;color:var(--dsw-alias-label-secondary);line-height:1.5}.gm-main{min-width:0;min-height:0;flex:1;overflow:auto;padding:32px 40px}.gm-content{max-width:1100px;margin:0 auto;min-height:100%;display:flex;flex-direction:column}.gm-doc-head{display:flex;align-items:center;gap:16px;margin-bottom:24px}.gm-doc-icon{width:52px;height:52px}.gm-doc-title{font-size:20px;font-weight:700;margin:0 0 5px;overflow-wrap:anywhere}.gm-doc-subtitle{color:var(--dsw-alias-label-secondary);font-size:13px}.gm-badges{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}.gm-badge{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);padding:6px 10px;border-radius:7px;font-size:11px;color:var(--dsw-alias-label-secondary)}.gm-editor{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;min-height:420px;flex:1}.gm-editor-head,.gm-editor-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 16px}.gm-editor-head{border-bottom:1px solid var(--dsw-alias-border-l1)}.gm-editor-foot{border-top:1px solid var(--dsw-alias-border-l1)}.gm-textarea{display:block;resize:vertical;flex:1;width:100%;min-height:330px;padding:22px;border:0;outline:none;background:transparent;color:inherit;font:13px/1.8 ui-monospace,SFMono-Regular,Consolas,monospace}.gm-button{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:8px 12px;border-radius:8px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:inherit;cursor:pointer;font:inherit;font-size:12px;font-weight:600;white-space:nowrap}.gm-button:hover:not(:disabled){background:var(--dsw-alias-bg-layer-2)}.gm-button:disabled{opacity:.5;cursor:not-allowed}.gm-primary{background:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base)}.gm-primary:hover:not(:disabled){background:var(--dsw-alias-brand-primary);opacity:.88}.gm-error{color:var(--dsw-alias-state-error-primary);font-size:12px;line-height:1.5;padding:10px 0}.gm-new{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}.gm-new .gm-input{flex:1 1 100%}.gm-footnote{margin-top:16px;font-size:12px;color:var(--dsw-alias-label-secondary)}@media(max-width:700px){.gm-header{padding:22px}.gm-sidebar{width:205px;padding:20px 10px}.gm-main{padding:24px 18px}.gm-subtitle{display:none}}@media(max-width:480px){.gm-body{flex-direction:column;overflow:auto}.gm-sidebar{width:auto;max-height:230px;border-right:0;border-bottom:1px solid var(--dsw-alias-border-l1)}.gm-main{overflow:visible}.gm-editor{min-height:350px}}
`;
    const previewCss = `.gm-button[aria-pressed=true]{background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-border-l2)}.gm-preview{flex:1;min-height:330px;padding:22px;overflow:auto;overflow-wrap:anywhere;line-height:1.7;font-size:14px}.gm-preview p{white-space:pre-wrap}.gm-preview h1,.gm-preview h2,.gm-preview h3{line-height:1.3}.gm-preview pre{overflow:auto;padding:14px;border-radius:8px;background:var(--dsw-alias-bg-layer-2)}.gm-preview code{font-family:ui-monospace,SFMono-Regular,Consolas,monospace}.gm-preview :not(pre)>code{padding:2px 4px;border-radius:4px;background:var(--dsw-alias-bg-layer-2)}.gm-preview a{color:var(--dsw-alias-brand-primary)}.gm-preview blockquote{margin-left:0;padding-left:14px;border-left:3px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);white-space:pre-wrap}.gm-preview hr{border:0;border-top:1px solid var(--dsw-alias-border-l1)}.gm-table-wrap{overflow:auto}.gm-preview table{border-collapse:collapse}.gm-preview th,.gm-preview td{padding:7px 10px;border:1px solid var(--dsw-alias-border-l1);text-align:left}.gm-preview th{background:var(--dsw-alias-bg-layer-2)}`;
    // Render Markdown as React elements, never as raw HTML. Links are limited to safe external protocols.
    function inlineMarkdown(text) {
      const nodes = []; const pattern = /(`[^`\n]+`|\*\*[^*\n]+\*\*|__[^_\n]+__|~~[^~\n]+~~|\*[^*\n]+\*|_[^_\n]+_|\[[^\]\n]+\]\([^\s)]+\))/g;
      let start = 0, match;
      while ((match = pattern.exec(text))) {
        if (match.index > start) nodes.push(text.slice(start, match.index));
        const token = match[0], key = match.index;
        if (token[0] === '`') nodes.push(h('code', { key }, token.slice(1, -1)));
        else if (token.startsWith('**') || token.startsWith('__')) nodes.push(h('strong', { key }, token.slice(2, -2)));
        else if (token.startsWith('~~')) nodes.push(h('del', { key }, token.slice(2, -2)));
        else if (token[0] === '*' || token[0] === '_') nodes.push(h('em', { key }, token.slice(1, -1)));
        else {
          const parts = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
          if (parts && /^(https?:|mailto:)/i.test(parts[2])) nodes.push(h('a', { key, href: parts[2], target: '_blank', rel: 'noopener noreferrer' }, parts[1]));
          else nodes.push(token);
        }
        start = pattern.lastIndex;
      }
      if (start < text.length) nodes.push(text.slice(start));
      return nodes;
    }
    function MarkdownPreview({ text, empty }) {
      const lines = text.replace(/\r\n?/g, '\n').split('\n'), blocks = [];
      let i = 0;
      while (i < lines.length) {
        const line = lines[i], key = i;
        if (!line.trim()) { i++; continue; }
        const fence = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
        if (fence) { i++; const code = []; while (i < lines.length && !new RegExp('^\\s{0,3}' + fence[1][0] + '{' + fence[1].length + ',}\\s*$').test(lines[i])) code.push(lines[i++]); if (i < lines.length) i++; blocks.push(h('pre', { key }, h('code', null, code.join('\n')))); continue; }
        const head = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
        if (head) { blocks.push(h(`h${head[1].length}`, { key }, ...inlineMarkdown(head[2]))); i++; continue; }
        if (/^\s{0,3}(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)) { blocks.push(h('hr', { key })); i++; continue; }
        if (line.includes('|') && i + 1 < lines.length && /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lines[i + 1])) {
          const cells = value => value.trim().replace(/^\||\|$/g, '').split('|').map(cell => cell.trim());
          const headers = cells(line); i += 2; const rows = [];
          while (i < lines.length && lines[i].trim() && lines[i].includes('|')) { const row = cells(lines[i]); rows.push(h('tr', { key: i }, ...headers.map((_, n) => h('td', { key: n }, ...inlineMarkdown(row[n] || ''))))); i++; }
          blocks.push(h('div', { key, className: 'gm-table-wrap' }, h('table', null, h('thead', null, h('tr', null, ...headers.map((cell, n) => h('th', { key: n }, ...inlineMarkdown(cell))))), h('tbody', null, ...rows)))); continue;
        }
        const list = /^\s{0,3}([-+*]|\d+[.)])\s+(.+)$/.exec(line);
        if (list) { const ordered = /^\d/.test(list[1]), items = []; while (i < lines.length) { const item = /^\s{0,3}([-+*]|\d+[.)])\s+(.+)$/.exec(lines[i]); if (!item || /^\d/.test(item[1]) !== ordered) break; const check = /^\[([ xX])\]\s+(.*)$/.exec(item[2]); items.push(h('li', { key: i }, ...(check ? [h('input', { key: 'check', type: 'checkbox', checked: check[1] !== ' ', readOnly: true, disabled: true }), ' ', ...inlineMarkdown(check[2])] : inlineMarkdown(item[2])))); i++; } blocks.push(h(ordered ? 'ol' : 'ul', { key }, ...items)); continue; }
        if (/^\s{0,3}>\s?/.test(line)) { const quote = []; while (i < lines.length && /^\s{0,3}>\s?/.test(lines[i])) quote.push(lines[i++].replace(/^\s{0,3}>\s?/, '')); blocks.push(h('blockquote', { key }, ...inlineMarkdown(quote.join('\n')))); continue; }
        const paragraph = [line]; i++; while (i < lines.length && lines[i].trim() && !/^\s{0,3}(#{1,6}\s|>|`{3,}|~{3,}|[-+*]\s|\d+[.)]\s)/.test(lines[i])) paragraph.push(lines[i++]);
        blocks.push(h('p', { key }, ...inlineMarkdown(paragraph.join('\n'))));
      }
      return h('div', { className: 'gm-preview' }, ...(blocks.length ? blocks : [h('p', { key: 'empty', className: 'gm-muted' }, empty)]));
    }
    function Icon({ kind = 'book', size = 18 }) {
      const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
      if (kind === 'user') return h('svg', common, h('circle', { cx: 12, cy: 8, r: 3.5 }), h('path', { d: 'M5 20c.4-4 2.8-6 7-6s6.6 2 7 6' }));
      if (kind === 'folder') return h('svg', common, h('path', { d: 'M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }));
      return h('svg', common, h('path', { d: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z' }), h('path', { d: 'M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8M8 10h6' }));
    }
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register('globalMemory', 'en', dictionaries.en));
        ctx.effect(() => ctx.locale.register('globalMemory', 'zh', dictionaries.zh));
        const t = ctx.locale.bind('globalMemory');
        function Page() {
          React.useSyncExternalStore(ctx.locale.subscribe.bind(ctx.locale), ctx.locale.getSnapshot.bind(ctx.locale));
          const [files, setFiles] = React.useState([]), [selected, setSelected] = React.useState('Memory');
          const [draft, setDraft] = React.useState(''), [base, setBase] = React.useState(null);
          const [filter, setFilter] = React.useState(''), [error, setError] = React.useState(''), [loading, setLoading] = React.useState(true), [saving, setSaving] = React.useState(false);
          const [creating, setCreating] = React.useState(false), [newName, setNewName] = React.useState('');
          const [libraryOpen, setLibraryOpen] = React.useState(true), [preview, setPreview] = React.useState(false);
          const dirty = base !== null && draft !== base.content;
          const bytes = new TextEncoder().encode(draft).length, limit = selected === 'Memory' || selected === 'User' ? 2048 : 262144;
          const getFiles = React.useCallback(async () => {
            const response = await fetch('/api/global-memory', { credentials: 'same-origin', cache: 'no-store' });
            const value = await response.json(); if (!response.ok) throw new Error(value.error || response.statusText); return value.files;
          }, []);
          const load = React.useCallback(async (id) => {
            setLoading(true); setError('');
            try {
              const next = await getFiles(); setFiles(next);
              const target = next.find(x => x.id === id) || next[0];
              if (target) { setSelected(target.id); setBase(target); setDraft(target.content); }
            } catch (e) { setError(String(e.message || e)); } finally { setLoading(false); }
          }, [getFiles]);
          React.useEffect(() => { void load('Memory'); }, [load]);
          React.useEffect(() => { const warn = e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } }; window.addEventListener('beforeunload', warn); return () => window.removeEventListener('beforeunload', warn); }, [dirty]);
          const canDiscard = () => !dirty || window.confirm(t('discard'));
          function choose(file) { if (saving || selected === file.id || !canDiscard()) return; setSelected(file.id); setBase(file); setDraft(file.content); setError(''); }
          async function save() {
            if (!base || saving || bytes > limit) return; setSaving(true); setError('');
            try {
              const response = await fetch('/api/global-memory', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'write', id: selected, content: draft, revision: base.revision }) });
              const value = await response.json(); if (!response.ok) throw new Error(response.status === 409 ? t('conflict') : value.error || response.statusText);
              const updated = { ...base, ...value, content: draft, exists: true }; setBase(updated); setFiles(current => current.map(x => x.id === selected ? updated : x));
            } catch (e) { setError(String(e.message || e)); } finally { setSaving(false); }
          }
          async function remove() {
            if (!base || saving) return;
            if (!window.confirm(`${t('deleteConfirm')}\n\n${selected}.md${dirty ? `\n\n${t('deleteDraft')}` : ''}`)) return;
            setSaving(true); setError('');
            try {
              let emptyRevision = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
              if (base.exists !== false) {
                const response = await fetch('/api/global-memory', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'delete', id: selected, revision: base.revision }) });
                const result = await response.json();
                if (!response.ok) throw new Error(response.status === 409 ? t('conflict') : result.error || response.statusText);
                emptyRevision = result.revision;
              }
              if (selected === 'Memory' || selected === 'User') {
                const empty = { id: selected, content: '', bytes: 0, revision: emptyRevision, exists: false };
                setFiles(current => current.map(file => file.id === selected ? empty : file)); setBase(empty); setDraft('');
              } else {
                const next = files.find(file => file.id === 'Memory');
                setFiles(current => current.filter(file => file.id !== selected));
                if (next) { setSelected(next.id); setBase(next); setDraft(next.content); } else { setBase(null); setDraft(''); }
              }
            } catch (e) { setError(String(e.message || e)); } finally { setSaving(false); }
          }
          async function create() {
            if (saving || !canDiscard()) return;
            if (!/^[\p{L}\p{N}_-]+(?:\/[\p{L}\p{N}_-]+)*$/u.test(newName) || newName.length > 233) { setError(t('invalid')); return; }
            const id = `topics/${newName}`; const existing = files.find(x => x.id === id);
            if (existing) { setSelected(id); setBase(existing); setDraft(existing.content); setCreating(false); setError(''); return; }
            // A new draft does not touch disk until explicitly saved.
            const revision = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
            const next = { id, content: '', bytes: 0, revision, exists: false }; setFiles(old => [...old, next]); setSelected(id); setBase(next); setDraft(''); setCreating(false); setNewName(''); setError('');
          }
          const shown = files.filter(x => x.id.toLocaleLowerCase().includes(filter.toLocaleLowerCase()));
          const pinned = shown.filter(x => x.id === 'Memory' || x.id === 'User'), topics = shown.filter(x => x.id.startsWith('topics/'));
          const kind = selected === 'Memory' ? 'book' : selected === 'User' ? 'user' : 'folder';
          const title = selected === 'Memory' ? t('hot') : selected === 'User' ? t('user') : selected.replace(/^topics\//, '');
          const subtitle = selected === 'Memory' ? t('hotDesc') : selected === 'User' ? t('userDesc') : t('topicDesc');
          const row = file => { const k = file.id === 'Memory' ? 'book' : file.id === 'User' ? 'user' : 'folder'; const name = file.id === 'Memory' ? t('hot') : file.id === 'User' ? t('user') : file.id.replace(/^topics\//, ''); const desc = file.id === 'Memory' ? 'Memory.md' : file.id === 'User' ? 'User.md' : file.id + '.md'; return h('button', { key: file.id, type: 'button', className: 'gm-item', 'aria-current': selected === file.id ? 'true' : undefined, onClick: () => choose(file), disabled: saving }, h('span', { className: 'gm-item-icon' }, h(Icon, { kind: k, size: 16 })), h('span', { className: 'gm-item-main' }, h('span', { className: 'gm-item-name' }, name), h('div', { className: 'gm-item-desc' }, desc))); };
          return h('div', { className: 'gm-page' }, h('style', null, css + previewCss),
            h('header', { className: 'gm-header' }, h('div', { style: { display: 'flex', alignItems: 'center', gap: 14 } }, h('button', { className: 'gm-button', type: 'button', onClick: () => setLibraryOpen(open => !open), 'aria-label': libraryOpen ? t('hideLibrary') : t('showLibrary'), 'aria-expanded': libraryOpen, 'aria-controls': 'gm-memory-library', title: libraryOpen ? t('hideLibrary') : t('showLibrary') }, '☰'), h('h1', { className: 'gm-title' }, t('title'))), h('button', { className: 'gm-button', type: 'button', disabled: loading || saving, onClick: () => { if (canDiscard()) void load(selected); } }, '↻ ', t('refresh'))),
            h('div', { className: 'gm-body' },
              libraryOpen && h('aside', { className: 'gm-sidebar', id: 'gm-memory-library' }, h('div', { className: 'gm-library' }, h('span', { className: 'gm-caption' }, t('library')), h('button', { className: 'gm-button', type: 'button', onClick: () => setCreating(!creating), 'aria-expanded': creating }, '+ ', t('newTopic'))),
                creating && h('div', { className: 'gm-new' }, h('input', { className: 'gm-input', value: newName, onChange: e => setNewName(e.target.value), placeholder: t('newPlaceholder'), 'aria-label': t('newTopic') }), h('button', { className: 'gm-button', type: 'button', onClick: create }, t('create')), h('button', { className: 'gm-button', type: 'button', onClick: () => setCreating(false) }, t('cancel'))),
                h('input', { className: 'gm-search', value: filter, onChange: e => setFilter(e.target.value), placeholder: t('search'), 'aria-label': t('search') }),
                h('div', { className: 'gm-section' }, t('pinned')), h('nav', { className: 'gm-list', 'aria-label': t('pinned') }, ...pinned.map(row)),
                h('div', { className: 'gm-section' }, t('topics')), h('nav', { className: 'gm-list', 'aria-label': t('topics') }, ...(topics.length ? topics.map(row) : [h('span', { key: 'empty', className: 'gm-muted', style: { padding: '8px' } }, filter ? t('topicEmpty') : t('noTopics'))]))),
              h('main', { className: 'gm-main' }, h('div', { className: 'gm-content' }, loading && !base ? h('p', { className: 'gm-muted' }, t('loading')) : !base ? h('p', { className: 'gm-muted' }, t('selectHint')) : h(React.Fragment, null,
                h('div', { className: 'gm-doc-head' }, h('span', { className: 'gm-doc-icon' }, h(Icon, { kind, size: 24 })), h('div', null, h('h2', { className: 'gm-doc-title' }, title), h('div', { className: 'gm-doc-subtitle' }, subtitle))),
                h('div', { className: 'gm-badges' }, h('span', { className: 'gm-badge' }, selected + '.md'), h('span', { className: 'gm-badge' }, t('path')), h('span', { className: 'gm-badge' }, `${t('limit')}: ${limit === 2048 ? '2 KiB' : '256 KiB'}`)),
                h('section', { className: 'gm-editor', 'aria-label': t('editor') }, h('div', { className: 'gm-editor-head' }, h('div', { style: { display: 'flex', gap: 6 } }, h('button', { type: 'button', className: 'gm-button', 'aria-pressed': !preview, onClick: () => setPreview(false) }, t('edit')), h('button', { type: 'button', className: 'gm-button', 'aria-pressed': preview, onClick: () => setPreview(true) }, t('preview'))), h('span', { className: 'gm-muted', role: 'status' }, dirty ? t('unsaved') : t('saved'))),
                  preview ? h(MarkdownPreview, { text: draft, empty: t('previewEmpty') }) : h('textarea', { className: 'gm-textarea', value: draft, disabled: saving, onChange: e => setDraft(e.target.value), placeholder: t('empty'), spellCheck: false, 'aria-label': t('editor') }),
                  h('div', { className: 'gm-editor-foot' }, h('span', { className: 'gm-muted', style: bytes > limit ? { color: 'var(--dsw-alias-state-error-primary)' } : undefined }, `${bytes} / ${limit} ${t('bytes')}`), h('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } }, h('button', { className: 'gm-button', type: 'button', style: { color: 'var(--dsw-alias-state-error-primary)' }, disabled: saving || (base.exists === false && (selected === 'Memory' || selected === 'User')), onClick: remove }, t('delete')), h('button', { className: 'gm-button gm-primary', type: 'button', disabled: saving || bytes > limit || (!dirty && base.exists !== false), onClick: save }, saving ? t('saving') : t('save'))))),
                null), error && h('div', { className: 'gm-error', role: 'alert' }, `${t('error')}: ${error}`)))));
        }
        function PanelIcon({ size }) { return h(Icon, { size }); }
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id: 'global-memory', order: 10, label: () => t('title') }, PanelIcon));
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'global-memory' }, Page));
      },
    };
  },
});
