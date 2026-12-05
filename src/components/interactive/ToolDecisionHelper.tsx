import React, { useState } from 'react';
import { CheckCircle2, Sliders } from 'lucide-react';

export const ToolDecisionHelper: React.FC = () => {
  const [wantsVisualGraph, setWantsVisualGraph] = useState<'yes' | 'no'>('no');
  const [hasSearchGaps, setHasSearchGaps] = useState<'yes' | 'no'>('no');
  const [multiAgent, setMultiAgent] = useState<'yes' | 'no'>('no');
  const [wantsZeroExtra, setWantsZeroExtra] = useState<'yes' | 'no'>('yes');

  const recommendObsidian = wantsVisualGraph === 'yes';
  const recommendJev = hasSearchGaps === 'yes' && wantsZeroExtra === 'no';
  const recommendAvenox = multiAgent === 'yes' || hasSearchGaps === 'yes';

  return (
    <div className="glass-card" style={{ padding: 20, margin: '1.5rem 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <Sliders size={19} style={{ color: 'var(--accent-purple)' }} />
        <strong style={{ fontSize: '1.02rem' }}>
          Karar Yardımcısı: Senin İçin Hangi Kurulum Mantıklı?
        </strong>
      </div>
      <p style={{ margin: '0 0 16px', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
        Notlarını nasıl okumak istediğini, hangi ajanları kullandığını ve aramada neyin eksik kaldığını seç.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 12, marginBottom: 16 }}>
        <div style={{ padding: 12, borderRadius: 12, background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 8 }}>
            1. Notları görsel grafik / geri bağlantılarla okumak istiyor musun?
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className="btn"
              style={{ flex: 1, background: wantsVisualGraph === 'yes' ? 'var(--accent-soft)' : undefined, borderColor: wantsVisualGraph === 'yes' ? 'var(--accent)' : undefined }}
              onClick={() => setWantsVisualGraph('yes')}
            >
              Evet
            </button>
            <button
              type="button"
              className="btn"
              style={{ flex: 1, background: wantsVisualGraph === 'no' ? 'var(--accent-soft)' : undefined, borderColor: wantsVisualGraph === 'no' ? 'var(--accent)' : undefined }}
              onClick={() => setWantsVisualGraph('no')}
            >
              Hayır / VS Code yeter
            </button>
          </div>
        </div>

        <div style={{ padding: 12, borderRadius: 12, background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 8 }}>
            2. Yerel aramada ilgili notları düzenli olarak kaçırıyor musun?
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className="btn"
              style={{ flex: 1, background: hasSearchGaps === 'yes' ? 'var(--accent-soft)' : undefined, borderColor: hasSearchGaps === 'yes' ? 'var(--accent)' : undefined }}
              onClick={() => setHasSearchGaps('yes')}
            >
              Evet
            </button>
            <button
              type="button"
              className="btn"
              style={{ flex: 1, background: hasSearchGaps === 'no' ? 'var(--accent-soft)' : undefined, borderColor: hasSearchGaps === 'no' ? 'var(--accent)' : undefined }}
              onClick={() => setHasSearchGaps('no')}
            >
              Hayır / Henüz ölçmedim
            </button>
          </div>
        </div>

        <div style={{ padding: 12, borderRadius: 12, background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 8 }}>
            3. Codex dışında Claude Code / Antigravity ile de ortak hafıza ister misin?
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className="btn"
              style={{ flex: 1, background: multiAgent === 'yes' ? 'var(--accent-soft)' : undefined, borderColor: multiAgent === 'yes' ? 'var(--accent)' : undefined }}
              onClick={() => setMultiAgent('yes')}
            >
              Evet
            </button>
            <button
              type="button"
              className="btn"
              style={{ flex: 1, background: multiAgent === 'no' ? 'var(--accent-soft)' : undefined, borderColor: multiAgent === 'no' ? 'var(--accent)' : undefined }}
              onClick={() => setMultiAgent('no')}
            >
              Sadece Codex
            </button>
          </div>
        </div>

        <div style={{ padding: 12, borderRadius: 12, background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 8 }}>
            4. Ek bir ücretli API olmadan devam etmek istiyor musun?
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className="btn"
              style={{ flex: 1, background: wantsZeroExtra === 'yes' ? 'var(--accent-soft)' : undefined, borderColor: wantsZeroExtra === 'yes' ? 'var(--accent)' : undefined }}
              onClick={() => setWantsZeroExtra('yes')}
            >
              Evet, ek API istemiyorum
            </button>
            <button
              type="button"
              className="btn"
              style={{ flex: 1, background: wantsZeroExtra === 'no' ? 'var(--accent-soft)' : undefined, borderColor: wantsZeroExtra === 'no' ? 'var(--accent)' : undefined }}
              onClick={() => setWantsZeroExtra('no')}
            >
              Hayır, ölçerek deneyebilirim
            </button>
          </div>
        </div>
      </div>

      <div
        style={{
          padding: 16,
          borderRadius: 12,
          background: 'var(--success-soft)',
          border: '1px solid rgba(52, 211, 153, 0.35)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 8, color: 'var(--success)' }}>
          <CheckCircle2 size={18} />
          <span>Sana Özel Önerilen Kurulum</span>
        </div>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
          <li>
            <strong>Çekirdek Hafıza:</strong>{' '}
            {recommendAvenox
              ? 'AvenoxBeyin V3’ü deneyip ilgili notu kullandığın her ajanda kaynak yoluyla geri çağır.'
              : 'Bir Markdown karar notuyla başla. Oturumlar arasında düzenli arama istediğinde V3 kurulumunu dene.'}
          </li>
          <li>
            <strong>Obsidian:</strong>{' '}
            {recommendObsidian
              ? 'Temel uygulamayı edinip mevcut klasörü kasa olarak aç.'
              : 'Dosyaları metin editöründe veya V3’ün salt okunur yerel web görünümünde aç.'}
          </li>
          <li>
            <strong>Jev (TypeSafe AI):</strong>{' '}
            {recommendJev
              ? 'Gizli veri içermeyen sorgular üzerinde ölç. Jev, yerel aramanın getirdiği adayları değerlendirebilir. Eksik aday önce yerel aramada ele alınır.'
              : 'İlk denemeyi yerel aramayla yap ve kaynakları karşılaştır.'}
          </li>
        </ul>
      </div>
    </div>
  );
};
