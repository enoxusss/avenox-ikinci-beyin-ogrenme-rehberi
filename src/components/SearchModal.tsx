import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { Module } from '../types/academy';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  modules: Module[];
  onNavigate: (moduleId: string, lessonId: string) => void;
}

interface SearchHit {
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
  lessonId: string;
  lessonTitle: string;
  snippet: string;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  modules,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    if (q.length < 2) return [];
    const hits: SearchHit[] = [];

    for (const mod of modules) {
      for (const lesson of mod.lessons) {
        const textParts: string[] = [
          lesson.title,
          lesson.subtitle,
          ...lesson.keyTakeaways,
        ];
        for (const block of lesson.blocks) {
          if (block.text) textParts.push(block.text);
          if (block.callout) textParts.push(block.callout.title, block.callout.body);
          if (block.title) textParts.push(block.title);
          if (block.body) textParts.push(block.body);
          if (block.code) textParts.push(block.code.code, block.code.explanation || '');
          if (block.items) {
            for (const it of block.items) {
              textParts.push(`${it.label || ''} ${it.text}`);
            }
          }
          if (block.deepDive) {
            textParts.push(block.deepDive.title, ...block.deepDive.paragraphs);
          }
          if (block.paragraphs) {
            textParts.push(...block.paragraphs);
          }
          if (block.myth) {
            textParts.push(block.myth.claim, block.myth.reality, block.myth.technicalReason);
          }
          if (block.table) {
            textParts.push(...block.table.headers, ...block.table.rows.flat());
          }
          if (block.headers) textParts.push(...block.headers);
          if (block.rows) textParts.push(...block.rows.flat());
        }

        const full = textParts.join(' ');
        const lower = full.toLocaleLowerCase('tr');
        const idx = lower.indexOf(q);
        if (idx !== -1) {
          const start = Math.max(0, idx - 55);
          const end = Math.min(full.length, idx + q.length + 95);
          const snippet = `${start > 0 ? '…' : ''}${full.slice(start, end)}${end < full.length ? '…' : ''}`;
          hits.push({
            moduleId: mod.id,
            moduleNumber: mod.number,
            moduleTitle: mod.shortTitle,
            lessonId: lesson.id,
            lessonTitle: lesson.title,
            snippet,
          });
        }
      }
    }
    return hits.slice(0, 20);
  }, [query, modules]);

  if (!open) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '10vh',
        background: 'rgba(2, 6, 23, 0.65)',
        backdropFilter: 'blur(6px)',
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel animate-in"
        role="dialog"
        aria-modal="true"
        aria-label="Derslerde ara"
        style={{
          width: 'min(660px, 94vw)',
          maxHeight: '76vh',
          borderRadius: 18,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          background: 'var(--glass-bg-strong)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 18px',
            borderBottom: '1px solid var(--glass-border)',
          }}
        >
          <Search size={19} style={{ color: 'var(--accent)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
            }}
            aria-label="Arama metni"
            aria-describedby="search-status"
            placeholder="Tüm derslerde ara: örn. writable_roots, Jev, AGENTS.md, SQLite, token, Obsidian..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              color: 'var(--text-primary)',
              fontSize: '0.98rem',
              fontFamily: 'inherit',
            }}
          />
          <button type="button" className="btn btn-icon" onClick={onClose} aria-label="Kapat">
            <X size={17} />
          </button>
        </div>

        <p id="search-status" className="sr-only" aria-live="polite">
          {query.trim().length < 2 ? 'En az 2 karakter yaz.' : `${results.length} sonuç`}
        </p>
        <div style={{ overflowY: 'auto', padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {query.trim().length < 2 ? (
            <div style={{ padding: '26px 14px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Aramak için en az 2 karakter yaz. Önerilen terimler: <code>AGENTS.md</code>,{' '}
              <code>Jev</code>, <code>writable_roots</code>, <code>SQLite</code>,{' '}
              <code>handoff</code>, <code>Obsidian</code>.
            </div>
          ) : results.length === 0 ? (
            <div style={{ padding: '26px 14px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              &ldquo;{query}&rdquo; için eşleşen ders içeriği bulunamadı.
            </div>
          ) : (
            results.map((hit) => (
              <button
                key={`${hit.moduleId}-${hit.lessonId}`}
                type="button"
                onClick={() => {
                  onNavigate(hit.moduleId, hit.lessonId);
                  onClose();
                }}
                className="glass-card"
                style={{
                  textAlign: 'left',
                  padding: '12px 14px',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  color: 'var(--text-primary)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <BookOpen size={14} style={{ color: 'var(--accent)' }} />
                  <span className="badge badge-accent">
                    Modül {hit.moduleNumber}: {hit.moduleTitle}
                  </span>
                  <strong style={{ fontSize: '0.94rem' }}>{hit.lessonTitle}</strong>
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {hit.snippet}
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
