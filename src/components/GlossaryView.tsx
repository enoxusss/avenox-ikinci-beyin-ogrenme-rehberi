import React, { useMemo, useState } from 'react';
import { ArrowRight, BookMarked, Lightbulb, Search, Wrench } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossary';
import { GlossaryTerm } from '../types/academy';
import { RichText } from './RichText';

interface GlossaryViewProps {
  onNavigate: (moduleId: string, lessonId: string) => void;
}

const CATEGORIES: ('Tümü' | GlossaryTerm['category'])[] = [
  'Tümü',
  'Mimari',
  'Depolama',
  'Ajan & Protokol',
  'Güvenlik & Sistem',
  'Yapay Zeka',
];

export const GlossaryView: React.FC<GlossaryViewProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Tümü' | GlossaryTerm['category']>('Tümü');

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    return GLOSSARY_TERMS.filter((t) => {
      if (category !== 'Tümü' && t.category !== category) return false;
      if (!q) return true;
      const haystack = `${t.term} ${(t.aliases || []).join(' ')} ${t.plainTurkish} ${t.analogy} ${t.technicalRole}`.toLocaleLowerCase('tr');
      return haystack.includes(q);
    });
  }, [query, category]);

  return (
    <div className="animate-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 8 }}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            background: 'linear-gradient(135deg, var(--accent-soft), var(--accent-purple-soft))',
            border: '1px solid var(--glass-border-strong)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent)',
          }}
        >
          <BookMarked size={21} strokeWidth={1.8} />
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem', letterSpacing: '-0.025em' }}>
            Teknik Terimler Sözlüğü
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.92rem', color: 'var(--text-muted)' }}>
            Kafanı karıştırabilecek tüm kavramların sade Türkçe açıklamaları ve günlük hayat benzetmeleri
          </p>
        </div>
      </div>

      {/* Search + Category filter bar */}
      <div
        className="glass-card"
        style={{
          padding: 16,
          marginTop: 18,
          marginBottom: 22,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 14px',
            borderRadius: 12,
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
          }}
        >
          <Search size={17} style={{ color: 'var(--accent)' }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Terim ara: örn. BM25, Sandbox, writable_roots, MCP, Receipt, Seatbelt, Token..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              color: 'var(--text-primary)',
              fontFamily: 'inherit',
              fontSize: '0.94rem',
            }}
          />
          <span className="badge badge-accent">{filtered.length} terim</span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                className="btn"
                onClick={() => setCategory(cat)}
                style={{
                  padding: '6px 12px',
                  fontSize: '0.8rem',
                  borderRadius: 999,
                  background: active ? 'var(--accent-soft)' : undefined,
                  borderColor: active ? 'var(--accent)' : undefined,
                  color: active ? 'var(--accent)' : 'var(--text-secondary)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 14,
        }}
      >
        {filtered.map((item) => (
          <div
            key={item.id}
            className="glass-card glass-card-interactive"
            style={{
              padding: 18,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <strong style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                  {item.term}
                </strong>
                <span className="badge badge-accent">{item.category}</span>
              </div>

              {item.aliases && item.aliases.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 10 }}>
                  {item.aliases.map((a) => (
                    <code
                      key={a}
                      style={{
                        fontSize: '0.74rem',
                        padding: '1px 6px',
                        borderRadius: 5,
                        background: 'var(--glass-bg)',
                        border: '1px solid var(--glass-border)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {a}
                    </code>
                  ))}
                </div>
              )}

              <p
                style={{
                  margin: '0 0 10px',
                  fontSize: '0.9rem',
                  color: 'var(--text-primary)',
                  lineHeight: 1.55,
                }}
              >
                {item.plainTurkish}
              </p>

              <div
                style={{
                  padding: '9px 11px',
                  borderRadius: 10,
                  background: 'var(--accent-soft)',
                  fontSize: '0.83rem',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 7,
                  marginBottom: 9,
                }}
              >
                <Lightbulb size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
                <span>
                  <strong style={{ color: 'var(--text-primary)' }}>Benzetme: </strong>
                  {item.analogy}
                </span>
              </div>

              <div
                style={{
                  padding: '8px 11px',
                  borderRadius: 10,
                  background: 'var(--glass-bg)',
                  border: '1px solid var(--glass-border)',
                  fontSize: '0.81rem',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 7,
                }}
              >
                <Wrench size={14} style={{ color: 'var(--accent-purple)', flexShrink: 0, marginTop: 2 }} />
                <span style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
                  <RichText text={item.technicalRole} enableGlossary={false} />
                </span>
              </div>
            </div>

            {item.relatedModuleId && item.relatedLessonId && (
              <button
                type="button"
                className="btn"
                onClick={() => onNavigate(item.relatedModuleId!, item.relatedLessonId!)}
                style={{
                  width: '100%',
                  justifyContent: 'space-between',
                  padding: '7px 12px',
                  fontSize: '0.8rem',
                }}
              >
                <span>İlgili Derse Git</span>
                <ArrowRight size={14} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
