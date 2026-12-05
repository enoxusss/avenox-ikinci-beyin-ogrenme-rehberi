import React, { useState } from 'react';
import { Download, Plus, StickyNote, Trash2, X } from 'lucide-react';
import { Module, PersonalNote } from '../types/academy';
import { NoteSelect } from './NoteSelect';

interface NotesDrawerProps {
  open: boolean;
  onClose: () => void;
  notes: PersonalNote[];
  modules: Module[];
  activeModuleId: string;
  onAddNote: (moduleId: string, title: string, content: string) => void;
  onUpdateNote: (id: string, title: string, content: string) => void;
  onDeleteNote: (id: string) => void;
}

export const NotesDrawer: React.FC<NotesDrawerProps> = ({
  open,
  onClose,
  notes,
  modules,
  activeModuleId,
  onAddNote,
  onDeleteNote,
}) => {
  const [filterScope, setFilterScope] = useState<'all' | 'current'>('all');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [targetScope, setTargetScope] = useState<string>(activeModuleId);

  if (!open) return null;

  const filteredNotes =
    filterScope === 'current'
      ? notes.filter((n) => n.moduleId === activeModuleId)
      : notes;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    onAddNote(targetScope || 'global', title, content.trim());
    setTitle('');
    setContent('');
  };

  const handleExportMarkdown = () => {
    const md = [
      '# İkinci Beyin Akademisi — Kişisel Notlarım',
      `Dışa aktarma tarihi: ${new Date().toLocaleString('tr-TR')}`,
      '',
      ...notes.map((n) => {
        const mod = modules.find((m) => m.id === n.moduleId);
        const scopeLabel = mod ? `Modül ${mod.number}: ${mod.shortTitle}` : 'Genel';
        return `## ${n.title}\n- **Kapsam:** ${scopeLabel}\n- **Güncelleme:** ${n.updatedAt}\n\n${n.content}\n\n---`;
      }),
    ].join('\n');

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ikinci-beyin-notlarim.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        display: 'flex',
        justifyContent: 'flex-end',
        background: 'rgba(2, 6, 23, 0.55)',
        backdropFilter: 'blur(4px)',
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel"
        style={{
          width: 'min(440px, 95vw)',
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          borderLeft: '1px solid var(--glass-border-strong)',
          background: 'var(--glass-bg-strong)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--glass-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <StickyNote size={19} style={{ color: 'var(--accent)' }} />
            <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Kişisel Notlarım ({notes.length})</h3>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {notes.length > 0 && (
              <button
                type="button"
                className="btn"
                onClick={handleExportMarkdown}
                title="Markdown (.md) olarak indir"
                style={{ padding: '6px 10px', fontSize: '0.78rem' }}
              >
                <Download size={14} />
                .md İndir
              </button>
            )}
            <button type="button" className="btn btn-icon" onClick={onClose} aria-label="Kapat">
              <X size={17} />
            </button>
          </div>
        </div>

        <form
          onSubmit={handleSave}
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--glass-border)',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <NoteSelect
            label="Not kapsamı"
            value={targetScope}
            onChange={setTargetScope}
            options={[
              { value: 'global', label: 'Genel Not' },
              ...modules.map((module) => ({ value: module.id, label: `Modül ${module.number}: ${module.shortTitle}` })),
            ]}
          />
          <input
            type="text"
            placeholder="Not başlığı (isteğe bağlı)..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              padding: '9px 12px',
              borderRadius: 9,
              border: '1px solid var(--glass-border)',
              background: 'var(--glass-bg)',
              color: 'var(--text-primary)',
              fontFamily: 'inherit',
              fontSize: '0.9rem',
            }}
          />
          <textarea
            rows={3}
            placeholder="Öğrendiklerini, Codex kurulum kararlarını veya sorularını buraya kaydet (tarayıcıda yerel saklanır)..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{
              padding: '9px 12px',
              borderRadius: 9,
              border: '1px solid var(--glass-border)',
              background: 'var(--glass-bg)',
              color: 'var(--text-primary)',
              fontFamily: 'inherit',
              fontSize: '0.9rem',
              resize: 'vertical',
            }}
          />
          <button type="submit" className="btn btn-primary">
            <Plus size={16} />
            Notu Kaydet
          </button>
        </form>

        <div style={{ padding: '10px 20px', display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="btn"
            style={{
              flex: 1,
              background: filterScope === 'all' ? 'var(--accent-soft)' : undefined,
              borderColor: filterScope === 'all' ? 'var(--accent)' : undefined,
            }}
            onClick={() => setFilterScope('all')}
          >
            Tümü ({notes.length})
          </button>
          <button
            type="button"
            className="btn"
            style={{
              flex: 1,
              background: filterScope === 'current' ? 'var(--accent-soft)' : undefined,
              borderColor: filterScope === 'current' ? 'var(--accent)' : undefined,
            }}
            onClick={() => setFilterScope('current')}
          >
            Bu Modül
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '8px 20px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filteredNotes.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '32px 12px', fontSize: '0.9rem' }}>
              Henüz not eklemedin. Notların tarayıcının yerel hafızasında (`localStorage`) saklanır ve istediğin zaman `.md` olarak dışa aktarabilirsin.
            </div>
          ) : (
            filteredNotes.map((note) => {
              const mod = modules.find((m) => m.id === note.moduleId);
              return (
                <div key={note.id} className="glass-card" style={{ padding: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <div>
                      <div style={{ fontWeight: 650, fontSize: '0.95rem' }}>{note.title}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>
                        {mod ? `Modül ${mod.number}: ${mod.shortTitle}` : 'Genel'} • {note.updatedAt}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-icon"
                      style={{ width: 30, height: 30, color: 'var(--danger)' }}
                      onClick={() => onDeleteNote(note.id)}
                      aria-label="Notu Sil"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <p
                    style={{
                      margin: '10px 0 0',
                      whiteSpace: 'pre-wrap',
                      fontSize: '0.88rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {note.content}
                  </p>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
