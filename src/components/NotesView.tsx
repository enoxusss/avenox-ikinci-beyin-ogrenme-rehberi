import { useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Bookmark, Check, Copy, Download, Edit3, NotebookPen, Plus, Search, Trash2, X } from 'lucide-react';
import { EXAMPLE_NOTES } from '../data/exampleNotes';
import type { Module, NoteDraft, PersonalNote } from '../types/academy';
import { NoteSelect } from './NoteSelect';
import './notebook.css';

interface NotesViewProps {
  notes: PersonalNote[];
  modules: Module[];
  activeModuleId: string;
  onAddNote: (draft: NoteDraft, templateId?: string) => void;
  onUpdateNote: (id: string, draft: NoteDraft) => void;
  onTogglePin: (id: string) => void;
  onDeleteNote: (id: string) => void;
}

type Editor = Omit<NoteDraft, 'tags'> & { id?: string; tags: string };

const searchKey = (value: string) => value.normalize('NFC').toLocaleLowerCase('tr-TR');

function readTags(value: string) {
  const tags = new Map<string, string>();
  for (const raw of value.split(',')) {
    const tag = raw.trim().replace(/^#+\s*/, '');
    const key = searchKey(tag);
    if (tag && !tags.has(key)) tags.set(key, tag);
  }
  return Array.from(tags.values());
}

export function NotesView({ notes, modules, activeModuleId, onAddNote, onUpdateNote, onTogglePin, onDeleteNote }: NotesViewProps) {
  const [tab, setTab] = useState<'personal' | 'examples'>('personal');
  const [scope, setScope] = useState('all');
  const [tag, setTag] = useState('');
  const [pinnedOnly, setPinnedOnly] = useState(false);
  const [search, setSearch] = useState('');
  const [editor, setEditor] = useState<Editor | null>(null);
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const editorTitle = useRef<HTMLInputElement>(null);

  const scopeLabels = useMemo(() => new Map([
    ['global', 'Genel'],
    ...modules.map((module) => [module.id, module.shortTitle] as const),
  ]), [modules]);
  const scopeOptions = Array.from(scopeLabels, ([value, label]) => ({ value, label }));
  const getScopeLabel = (id: string) => scopeLabels.get(id) ?? id;
  const allTags = useMemo(() => readTags(notes.flatMap((note) => note.tags ?? []).join(','))
    .sort((a, b) => a.localeCompare(b, 'tr-TR')), [notes]);
  const importedIds = new Set(notes.map((note) => note.templateId));

  const trimmedSearch = searchKey(search.trim());
  const visibleNotes = notes.filter((note) => {
    if (scope !== 'all' && note.moduleId !== scope) return false;
    if (pinnedOnly && !note.pinned) return false;
    if (tag && !note.tags?.some((value) => searchKey(value) === searchKey(tag))) return false;
    return searchKey([note.title, note.content, getScopeLabel(note.moduleId), ...(note.tags ?? [])].join(' ')).includes(trimmedSearch);
  }).sort((first, second) => Number(Boolean(second.pinned)) - Number(Boolean(first.pinned)));

  function openEditor(note?: PersonalNote) {
    setTab('personal');
    setPendingDelete(null);
    setEditor(note
      ? { ...note, tags: note.tags?.join(', ') ?? '' }
      : { moduleId: scope !== 'all' ? scope : activeModuleId || 'global', title: '', content: '', tags: '' });
    requestAnimationFrame(() => editorTitle.current?.focus());
  }

  function saveNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor || !editor.content.trim()) return;
    const { id, tags, title, content, moduleId } = editor;
    const draft = { title, content: content.trim(), moduleId, tags: readTags(tags) };
    if (id) onUpdateNote(id, draft);
    else onAddNote(draft);
    if (scope !== 'all' && moduleId !== scope) setScope(moduleId);
    if (!id) setPinnedOnly(false);
    setTag('');
    setSearch('');
    setEditor(null);
    setNotice(id ? 'Değişiklikler kaydedildi.' : 'Not eklendi.');
  }

  function clearFilters() {
    setScope('all');
    setTag('');
    setSearch('');
    setPinnedOnly(false);
  }

  function copyExample(example: (typeof EXAMPLE_NOTES)[number]) {
    const { id, ...draft } = example;
    onAddNote(draft, id);
    setNotice(`“${draft.title}” notlarına kopyalandı.`);
  }

  function exportMarkdown() {
    const markdown = [
      '# İkinci Beyin Akademisi — Kişisel Notlar',
      '',
      ...notes.map((note) => [
        `## ${note.title}`,
        `- **Kapsam:** ${getScopeLabel(note.moduleId)}`,
        `- **Güncelleme:** ${note.updatedAt}`,
        note.tags?.length ? `- **Etiketler:** ${note.tags.join(', ')}` : '',
        note.pinned ? '- **Sabitlendi**' : '',
        '', note.content, '', '---', '',
      ].filter((line, index) => line || index >= 5).join('\n')),
    ].join('\n');

    const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ikinci-beyin-notlarim.md';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function deleteNote(note: PersonalNote) {
    if (editor?.id === note.id) setEditor(null);
    onDeleteNote(note.id);
    if (tag && !notes.some((item) => item.id !== note.id && item.tags?.some((value) => searchKey(value) === searchKey(tag)))) {
      setTag('');
    }
    setPendingDelete(null);
    setNotice('Not silindi.');
  }

  function renderTags(values: string[], interactive: boolean) {
    return values.length > 0 && (
      <ul className="notebook-tags" aria-label="Etiketler">
        {values.map((value) => (
          <li key={value}>{interactive
            ? <button type="button" aria-pressed={searchKey(tag) === searchKey(value)} onClick={() => setTag(searchKey(tag) === searchKey(value) ? '' : value)}>#{value}</button>
            : <span>#{value}</span>}</li>
        ))}
      </ul>
    );
  }

  return (
    <section className="notebook animate-in">
      <header className="notebook-heading">
        <div>
          <h1>Not Defteri</h1>
          <p>Derslerden çıkardığın kararları, soruları ve hatırlatmaları sakla.</p>
        </div>
        <div className="notebook-actions">
          {notes.length > 0 && <button type="button" className="btn" onClick={exportMarkdown}><Download size={16} /> Markdown indir</button>}
          <button type="button" className="btn btn-primary" onClick={() => openEditor()} disabled={editor !== null}>
            <Plus size={17} /> Yeni not
          </button>
        </div>
      </header>

      <div className="notebook-navigation" role="group" aria-label="Not defteri bölümleri">
        <button type="button" className="notebook-tab" aria-pressed={tab === 'personal'} onClick={() => setTab('personal')}>
          <NotebookPen size={16} /> Notlarım <span aria-hidden="true">{notes.length}</span>
        </button>
        <button type="button" className="notebook-tab" aria-pressed={tab === 'examples'} onClick={() => setTab('examples')}>
          <Copy size={15} /> Örnek notlar <span aria-hidden="true">{EXAMPLE_NOTES.length}</span>
        </button>
      </div>

      <p className="notebook-status" role="status">{notice}</p>

      {tab === 'examples' ? (
        <div className="notebook-example-grid">
          {EXAMPLE_NOTES.map((example) => {
            const copied = importedIds.has(example.id);
            return (
              <article key={example.id} className="notebook-card">
                <div className="notebook-card-header">
                  <div><span className="notebook-scope">{getScopeLabel(example.moduleId)}</span><h2>{example.title}</h2></div>
                </div>
                <p className="notebook-content">{example.content}</p>
                {renderTags(example.tags, false)}
                <button type="button" className="btn notebook-copy" disabled={copied} onClick={() => copyExample(example)}>
                  {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? 'Kopyalandı' : 'Notlarıma kopyala'}
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="notebook-layout" data-editor={Boolean(editor)}>
          {editor && (
            <form className="notebook-card notebook-editor" onSubmit={saveNote}
              onKeyDown={(event) => {
                if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
                  event.preventDefault();
                  event.currentTarget.requestSubmit();
                }
              }}>
              <h2>{editor.id ? 'Notu düzenle' : 'Yeni not'}</h2>
              <label>Başlık
                <input ref={editorTitle} value={editor.title} onChange={(event) => setEditor({ ...editor, title: event.target.value })} placeholder="Örn. Kurulum kararları" />
              </label>
              <label>Kapsam
                <NoteSelect label="Not kapsamı" value={editor.moduleId} onChange={(moduleId) => setEditor({ ...editor, moduleId })}
                  options={scopeLabels.has(editor.moduleId) ? scopeOptions : [{ value: editor.moduleId, label: editor.moduleId }, ...scopeOptions]} />
              </label>
              <label>İçerik
                <textarea value={editor.content} rows={7} required onChange={(event) => setEditor({ ...editor, content: event.target.value })} placeholder="Hatırlamak istediğin ayrıntıları yaz." />
              </label>
              <label>Etiketler
                <input value={editor.tags} onChange={(event) => setEditor({ ...editor, tags: event.target.value })} placeholder="Örn. kurulum, arama" aria-describedby="notebook-tag-hint" />
                <span id="notebook-tag-hint">Etiketleri virgülle ayır.</span>
              </label>
              <div className="notebook-editor-actions">
                <button type="button" className="btn" onClick={() => setEditor(null)}><X size={15} /> İptal</button>
                <button type="submit" className="btn btn-primary" disabled={!editor.content.trim()}>
                  <Check size={15} /> {editor.id ? 'Değişiklikleri kaydet' : 'Notu kaydet'}
                </button>
              </div>
            </form>
          )}

          <div className="notebook-list">
            <div className="notebook-filters">
              <label className="notebook-search">
                <Search size={17} aria-hidden="true" />
                <input type="search" value={search} aria-label="Notlarda ara" placeholder="Notlarda ara" onChange={(event) => setSearch(event.target.value)} />
              </label>
              <div className="notebook-filter-options">
                <NoteSelect label="Modüle göre filtrele" value={scope} onChange={setScope}
                  options={[{ value: 'all', label: 'Tüm kapsamlar' }, ...scopeOptions]} />
                {(allTags.length > 0 || tag) && <NoteSelect label="Etikete göre filtrele" value={searchKey(tag)} onChange={setTag}
                  options={[{ value: '', label: 'Tüm etiketler' }, ...allTags.map((label) => ({ value: searchKey(label), label }))]} />}
                <button type="button" className="btn notebook-pin-filter" aria-pressed={pinnedOnly} onClick={() => setPinnedOnly(!pinnedOnly)}>
                  <Bookmark size={15} /> Sabitlenenler
                </button>
              </div>
            </div>
            {visibleNotes.length > 0 ? (
              <div className="notebook-personal-grid">
                {visibleNotes.map((note) => (
                  <article key={note.id} className="notebook-card" data-pinned={Boolean(note.pinned)}>
                    <div className="notebook-card-header">
                      <div>
                        <span className="notebook-scope">{getScopeLabel(note.moduleId)}</span>
                        <h2>{note.title}</h2>
                      </div>
                      <div className="notebook-card-tools">
                        <button type="button" className="btn btn-icon" aria-label={note.pinned ? 'Sabitlemeyi kaldır' : 'Notu sabitle'} aria-pressed={Boolean(note.pinned)}
                          title={note.pinned ? 'Sabitlemeyi kaldır' : 'Notu sabitle'} onClick={() => onTogglePin(note.id)}>
                          <Bookmark size={16} fill={note.pinned ? 'currentColor' : 'none'} />
                        </button>
                        <button type="button" className="btn btn-icon" aria-label="Notu düzenle" title="Notu düzenle"
                          disabled={editor !== null} onClick={() => openEditor(note)}><Edit3 size={16} /></button>
                        <button type="button" className="btn btn-icon notebook-delete" aria-label="Notu sil" title="Notu sil"
                          onClick={() => setPendingDelete(note.id)}><Trash2 size={16} /></button>
                      </div>
                    </div>
                    <p className="notebook-content">{note.content}</p>
                    {renderTags(note.tags ?? [], true)}
                    <div className="notebook-date">{note.updatedAt}</div>
                    {pendingDelete === note.id && (
                      <div className="notebook-delete-confirm" role="group" aria-label="Not silme onayı">
                        <span>Bu not silinsin mi?</span>
                        <button type="button" className="btn" onClick={() => setPendingDelete(null)}>Vazgeç</button>
                        <button type="button" className="btn notebook-delete" onClick={() => deleteNote(note)}>Notu silmeyi onayla</button>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="notebook-empty notebook-card">
                <NotebookPen size={25} aria-hidden="true" />
                <h2>{notes.length ? 'Eşleşen not yok' : 'Henüz notun yok'}</h2>
                <p>{notes.length ? 'Başka bir terim ya da filtreyle dene.' : 'Bir ders notu yazabilir veya kullanıma hazır bir örneği kopyalayabilirsin.'}</p>
                {notes.length
                  ? <button type="button" className="btn" onClick={clearFilters}>Filtreleri temizle</button>
                  : <button type="button" className="btn" onClick={() => setTab('examples')}>Örnekleri incele</button>}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

