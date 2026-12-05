import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { LATEST_STABLE, RELEASES, RELEASES_CHECKED, ReleaseEntry } from '../../data/releases';
import { RichText } from '../RichText';
import { SimChip } from './sim/SimShell';
import './sim/sim.css';
import './release-timeline.css';

const TAGS: { id: ReleaseEntry['tags'][number] | 'hepsi'; label: string }[] = [
  { id: 'hepsi', label: 'Hepsi' },
  { id: 'oturum', label: 'Oturum' },
  { id: 'kopru', label: 'Köprü & Kapı' },
  { id: 'gizlilik', label: 'Gizlilik' },
  { id: 'arama', label: 'Arama' },
  { id: 'paket', label: 'Paketler' },
  { id: 'yakala', label: 'Yakala' },
  { id: 'istemci', label: 'İstemciler' },
  { id: 'kurulum', label: 'Kurulum' },
];

const KIND_META: Record<ReleaseEntry['kind'], { label: string; tone: 'success' | 'warning' | 'danger' }> = {
  stable: { label: 'Kararlı sürüm', tone: 'success' },
  unreleased: { label: 'Yayımlanmamış (main)', tone: 'warning' },
  'rfc-closed': { label: 'RFC · planlanmadı', tone: 'danger' },
};

export const ReleaseTimeline: React.FC = () => {
  const [tag, setTag] = useState<(typeof TAGS)[number]['id']>('hepsi');
  const [open, setOpen] = useState<string>(LATEST_STABLE);
  const items = RELEASES.filter((r) => tag === 'hepsi' || r.tags.includes(tag as ReleaseEntry['tags'][number]));

  return (
    <section className="sim" aria-label="Sürüm zaman çizelgesi">
      <header className="sim-head">
        <div className="sim-head-text">
          <span className="sim-lab" style={{ color: 'var(--success)', background: 'var(--success-soft)', borderColor: 'transparent' }}>Doğrulandı · {RELEASES_CHECKED}</span>
          <h3 className="sim-title">Sürüm zaman çizelgesi</h3>
          <p className="sim-subtitle">
            Rehberin esas aldığı sürüm <strong>V{LATEST_STABLE}</strong>. Bir sürüme tıkla, öne çıkanları oku, resmî notu aç.
          </p>
        </div>
      </header>
      <div className="sim-body">
        <div className="sim-select-row" role="group" aria-label="Konu filtresi">
          {TAGS.map((t) => (
            <button key={t.id} type="button" className="sim-btn" aria-pressed={tag === t.id} onClick={() => setTag(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        <ol className="rt-list">
          {items.map((r) => {
            const isOpen = open === r.version;
            return (
              <li key={r.version} className="rt-item" data-kind={r.kind}>
                <span className="rt-dot" aria-hidden="true" />
                <button type="button" className="rt-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? '' : r.version)}>
                  <span className="rt-version">{r.version.startsWith('3') ? `V${r.version}` : r.version}</span>
                  <span className="rt-title">{r.title}</span>
                  <span className="rt-date">{r.date}</span>
                </button>
                {isOpen && (
                  <div className="rt-body sim-fade">
                    <SimChip tone={KIND_META[r.kind].tone}>{KIND_META[r.kind].label}</SimChip>
                    <ul>
                      {r.highlights.map((h) => (
                        <li key={h}>
                          <RichText text={h} enableGlossary={false} />
                        </li>
                      ))}
                    </ul>
                    <a href={r.url} target="_blank" rel="noreferrer" className="rt-link">
                      Resmî kaynağı aç <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
      <footer className="sim-foot">Ara sürümlerin (3.0.2, 3.1.0, 3.3.0, 3.4.0, 3.6.0, 3.8.x, 3.10.0, 3.12.0) ayrıntısı resmî Releases sayfasında.</footer>
    </section>
  );
};
