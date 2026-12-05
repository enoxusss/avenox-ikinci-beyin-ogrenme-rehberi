import React, { useMemo, useState } from 'react';
import './interactive/sim/sim.css';
import { ArrowRight, Calendar, ExternalLink, Library, PlayCircle, Search, ShieldCheck } from 'lucide-react';
import { RESEARCH_DATE, SOURCES } from '../data/sources';
import { VIDEO_ENTRIES } from '../data/videos';
import { LATEST_STABLE } from '../data/releases';
import { ReleaseTimeline } from './interactive/ReleaseTimeline';
import type { SourceRef } from '../types/academy';

const STATUS_CLASSES: { label: string; tone: string; text: string; examples: string }[] = [
  { label: 'Kararlı', tone: 'badge-verified', text: 'Resmî sürüm paketinde gelir, sürüm notunda anlatılır.', examples: 'Çekirdek hafıza, hook’lar, Kapı, veri-cek, session-writes' },
  { label: 'İsteğe bağlı paket', tone: 'badge-accent', text: 'Pakette var ama sen kurmazsan hiçbir şey değişmez.', examples: 'Yakala + Hatırla, Video Motoru, global Köprü' },
  { label: 'Avenox’un kişisel iş akışı', tone: 'badge-opinion', text: 'Videoda gösterilir; Avenox’un kendi kasasındaki not ve skill’lerle yapılır.', examples: 'Instagram planı, reels, fatura demosu' },
  { label: 'Deneysel / yayımlanmamış', tone: 'badge-warning', text: 'Yalnız main dalında; kararlı sürümde yok.', examples: 'Görsel Tasarım, Rüya, Kullanım Paneli' },
  { label: 'Planlanan', tone: 'badge-warning', text: '3 Aralık 2026 itibarıyla resmî bir yol haritası duyurusu bulunamadı.', examples: '—' },
  { label: 'İptal edilmiş öneri', tone: 'badge-danger', text: 'Tartışıldı ama “not planned” olarak kapatıldı.', examples: 'V4 RFC (#368, #406)' },
];

const TYPE_LABEL: Record<SourceRef['type'], string> = {
  github: 'GitHub Deposu',
  'official-docs': 'Resmi Belge',
  youtube: 'YouTube',
};

interface SourcesViewProps {
  onNavigate: (moduleId: string, lessonId?: string) => void;
}

export const SourcesView: React.FC<SourcesViewProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const [type, setType] = useState<SourceRef['type'] | 'all'>('all');
  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    return SOURCES.filter((s) => (type === 'all' || s.type === type) && (!q || `${s.title} ${s.summary} ${s.dateNote ?? ''}`.toLocaleLowerCase('tr').includes(q)));
  }, [query, type]);
  return (
    <div className="animate-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <Library size={24} style={{ color: 'var(--accent)' }} />
        <h1 style={{ margin: 0, fontSize: '1.75rem', letterSpacing: '-0.02em' }}>
          Kaynaklar ve video rehberi
        </h1>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 22 }}>
        <span className="badge badge-accent">
          <Calendar size={13} />
          Son kaynak kontrolü {RESEARCH_DATE}
        </span>
        <span className="badge badge-verified">
          <ShieldCheck size={13} />
          Resmi belgeler ve proje test kayıtları
        </span>
      </div>

      <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
        Kurulum ve davranış bilgileri için resmi ürün belgeleri ile AvenoxBeyin deposunu kullan. İstemci test kayıtları denenmiş akışları ve bilinen sınırları gösterir. Video kartları izleme alıştırmaları içerir.
      </p>

      <h2 id="surum-merkezi" style={{ fontSize: '1.35rem', marginBottom: 6 }}>Sürüm merkezi</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 14 }}>
        Bu rehber <strong>V{LATEST_STABLE}</strong> sürümünü esas alır. Videoda veya bir sohbette duyduğun bir özelliği önce aşağıdaki sınıflardan birine yerleştir.
      </p>
      <div className="table-wrap" style={{ marginBottom: 18 }}>
        <table className="academy-table">
          <thead>
            <tr>
              <th>Sınıf</th>
              <th>Anlamı</th>
              <th>Örnekler</th>
            </tr>
          </thead>
          <tbody>
            {STATUS_CLASSES.map((c) => (
              <tr key={c.label}>
                <td><span className={`badge ${c.tone}`}>{c.label}</span></td>
                <td>{c.text}</td>
                <td>{c.examples}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ marginBottom: 32 }}>
        <ReleaseTimeline />
      </div>

      <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>
        Video izleme alıştırmaları
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 32 }}>
        {VIDEO_ENTRIES.map((v, i) => (
          <div key={v.id} className="glass-card" style={{ padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <PlayCircle size={18} style={{ color: 'var(--accent)' }} />
                <strong style={{ fontSize: '1.02rem' }}>
                  Video {i + 1}: {v.title}
                </strong>
                <span className="badge badge-accent">{v.era}</span>
                <span
                  className={`badge ${
                    v.relevanceStatus === 'current'
                      ? 'badge-verified'
                      : v.relevanceStatus === 'partially-outdated'
                      ? 'badge-warning'
                      : 'badge-opinion'
                  }`}
                >
                  {v.relevanceLabel}
                </span>
              </div>
              <a
                href={v.url}
                target="_blank"
                rel="noreferrer"
                className="btn"
                style={{ padding: '5px 10px', fontSize: '0.8rem', textDecoration: 'none' }}
              >
                YouTube&apos;da Aç
                <ExternalLink size={13} />
              </a>
            </div>
            <p style={{ margin: '0 0 10px', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              {v.summary}
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: 12,
                marginBottom: 10,
              }}
            >
              <div style={{ padding: 10, borderRadius: 10, background: 'var(--success-soft)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--success)', marginBottom: 4 }}>
                  İzledikten sonra dene
                </div>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {v.stillValid.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
              <div style={{ padding: 10, borderRadius: 10, background: 'var(--warning-soft)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--warning)', marginBottom: 4 }}>
                  Bugün kontrol et
                </div>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {v.outdatedOrChanged.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              <span>{v.timestampsNote}</span>
              <button
                type="button"
                className="btn"
                style={{ padding: '5px 10px', fontSize: '0.78rem' }}
                onClick={() => onNavigate(v.relatedModuleId, v.relatedLessonId)}
              >
                {v.relatedLessonId ? 'İlgili derse git' : 'İlgili modüle git'} <ArrowRight size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Başvuru kaynakları</h2>
      <div className="sources-filter" role="search">
        <label className="sources-search">
          <Search size={15} aria-hidden="true" />
          <span className="sr-only">Kaynaklarda ara</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Kaynaklarda ara (ör. KAPI, 3.19, yedek)" />
        </label>
        <div className="sources-chips" role="group" aria-label="Kaynak türü">
          {(['all', 'github', 'official-docs', 'youtube'] as const).map((t) => (
            <button key={t} type="button" className="sim-btn" aria-pressed={type === t} onClick={() => setType(t)}>
              {t === 'all' ? 'Hepsi' : TYPE_LABEL[t]}
            </button>
          ))}
        </div>
        <span className="sources-count" aria-live="polite">{filtered.length} kaynak</span>
      </div>
      {filtered.length === 0 && (
        <p style={{ color: 'var(--text-muted)' }}>Bu aramayla eşleşen kaynak yok. Filtreyi temizle veya başka bir kelime dene.</p>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12 }}>
        {filtered.map((s) => (
          <div key={s.id} className="glass-card" style={{ padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
                <span className={`badge ${s.status === 'verified' ? 'badge-verified' : 'badge-warning'}`}>
                  {TYPE_LABEL[s.type]}
                </span>
                {s.dateNote && <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{s.dateNote}</span>}
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 5 }}>{s.title}</div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{s.summary}</p>
            </div>
            {s.url && (
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.82rem',
                  color: 'var(--accent)',
                  textDecoration: 'none',
                  fontWeight: 600,
                }}
              >
                Kaynağa Git <ExternalLink size={13} />
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
