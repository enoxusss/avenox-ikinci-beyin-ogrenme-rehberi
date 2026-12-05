import React, { useState } from 'react';
import { Cpu, Database, Eye, FileText, Layers, Sparkles } from 'lucide-react';

interface LayerInfo {
  id: string;
  title: string;
  subtitle: string;
  required: boolean;
  details: string;
}

const LAYERS: LayerInfo[] = [
  {
    id: 'agent',
    title: '1. AI Ajanı (Codex / Claude Code / Antigravity)',
    subtitle: 'Okuyan, düşünen ve kod yazan aktif yürütücü',
    required: true,
    details:
      'Ajan çalışma alanındaki talimatları okur. Açık beyin becerisiyle beyin.py üzerinden ilgili notları ister. Otomatik kanca teslimi istemciye bağlıdır ve ayrıca sınanır.',
  },
  {
    id: 'engine',
    title: '2. AvenoxBeyin V3 Motoru (beyin.py + BM25 + Hooks)',
    subtitle: 'Python 3.11+ • Sıfır harici sunucu • Receipt & Handoff yönetimi',
    required: true,
    details:
      'Motor yerel aramayla ilgili notları bulabilir. İş sonucu kaydı yapılan değişikliği, devir kaydı sonraki oturumun açık işini taşır.',
  },
  {
    id: 'storage',
    title: '3. Çift Katmanlı Yerel Depolama (Markdown + SQLite)',
    subtitle: 'Kasa kaynakları (.md) ve yerel çalışma durumu (SQLite)',
    required: true,
    details:
      'Notu Markdown dosyasından doğrula. SQLite yerel arama ve çalışma durumu tutar. Kasa taşırken çalışma durumu için çoklu cihaz rehberine bak.',
  },
  {
    id: 'obsidian',
    title: '4. Obsidian (İsteğe Bağlı Görsel Arayüz)',
    subtitle: 'Senin görmen için • Grafik görünümü & geri bağlantılar',
    required: false,
    details:
      'Mevcut kasayı Obsidian’da açıp not bağlantılarını görebilirsin. Aynı Markdown dosyaları bir metin editöründe veya V3’ün salt okunur web görünümünde de açılabilir.',
  },
  {
    id: 'jev',
    title: '5. Jev — TypeSafe AI Karar Motoru (İsteğe Bağlı Eklenti)',
    subtitle: 'System One modeli • Varsayılan kapalı • API anahtarı gerektirir',
    required: false,
    details:
      'Jev, açıkça etkinleştirilen akışlarda not adaylarına ilişkin yapılandırılmış değerlendirme sağlayabilir. Aday seçimini ve dış servisle paylaşılan veriyi V3 Jev belgesinden kontrol et.',
  },
];

export const ArchitectureDiagram: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('storage');
  const [obsidianOn, setObsidianOn] = useState(false);
  const [jevOn, setJevOn] = useState(false);

  const selected = LAYERS.find((l) => l.id === selectedId) || LAYERS[0];

  return (
    <div className="glass-card" style={{ padding: 20, margin: '1.5rem 0' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 10,
          marginBottom: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Layers size={19} style={{ color: 'var(--accent)' }} />
          <strong style={{ fontSize: '1.02rem' }}>
            Etkileşimli AvenoxBeyin V3 Mimari Diyagramı
          </strong>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn"
            style={{
              padding: '5px 10px',
              fontSize: '0.78rem',
              background: obsidianOn ? 'var(--accent-purple-soft)' : undefined,
              borderColor: obsidianOn ? 'var(--accent-purple)' : undefined,
            }}
            onClick={() => setObsidianOn((v) => !v)}
          >
            <Eye size={14} />
            Obsidian: {obsidianOn ? 'Açık (Opsiyonel)' : 'Kapalı (Gerek Yok)'}
          </button>
          <button
            type="button"
            className="btn"
            style={{
              padding: '5px 10px',
              fontSize: '0.78rem',
              background: jevOn ? 'var(--warning-soft)' : undefined,
              borderColor: jevOn ? 'var(--warning)' : undefined,
            }}
            onClick={() => setJevOn((v) => !v)}
          >
            <Sparkles size={14} />
            Jev: {jevOn ? 'Açık (API)' : 'Kapalı (Varsayılan)'}
          </button>
        </div>
      </div>

      <p style={{ margin: '0 0 14px', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
        Yukarıdaki anahtarlarla Obsidian ve Jev&apos;i açıp kapatarak çekirdek sistemin bunlara bağımlı olmadan nasıl çalıştığını gör. Katmanlara tıklayarak ayrıntıyı incele.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, marginBottom: 14 }}>
        <button
          type="button"
          onClick={() => setSelectedId('agent')}
          className="glass-card"
          style={{
            textAlign: 'left',
            padding: 14,
            cursor: 'pointer',
            borderColor: selectedId === 'agent' ? 'var(--accent)' : undefined,
            background: selectedId === 'agent' ? 'var(--accent-soft)' : undefined,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <Cpu size={18} style={{ color: 'var(--accent)' }} />
            <span className="badge badge-verified">Zorunlu</span>
          </div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
            AI Ajanı (Codex / Claude)
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
            AGENTS.md / CLAUDE.md okur, oturumu yönetir
          </div>
        </button>

        <button
          type="button"
          onClick={() => setSelectedId('engine')}
          className="glass-card"
          style={{
            textAlign: 'left',
            padding: 14,
            cursor: 'pointer',
            borderColor: selectedId === 'engine' ? 'var(--accent)' : undefined,
            background: selectedId === 'engine' ? 'var(--accent-soft)' : undefined,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <Layers size={18} style={{ color: 'var(--accent)' }} />
            <span className="badge badge-verified">Zorunlu</span>
          </div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
            beyin.py + BM25 + Hooks
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
            Yerel arama, makbuz (receipt) ve devir kartı
          </div>
        </button>

        <button
          type="button"
          onClick={() => setSelectedId('storage')}
          className="glass-card"
          style={{
            textAlign: 'left',
            padding: 14,
            cursor: 'pointer',
            borderColor: selectedId === 'storage' ? 'var(--success)' : undefined,
            background: selectedId === 'storage' ? 'var(--success-soft)' : undefined,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <Database size={18} style={{ color: 'var(--success)' }} />
            <span className="badge badge-verified">Yerel depolama</span>
          </div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
            Markdown (.md) + SQLite
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
            Kasa klasörü ve yerel çalışma durumu
          </div>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, marginBottom: 16 }}>
        <button
          type="button"
          onClick={() => setSelectedId('obsidian')}
          className="glass-card"
          style={{
            textAlign: 'left',
            padding: 14,
            cursor: 'pointer',
            opacity: obsidianOn ? 1 : 0.58,
            borderStyle: obsidianOn ? 'solid' : 'dashed',
            borderColor: selectedId === 'obsidian' ? 'var(--accent-purple)' : undefined,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <FileText size={18} style={{ color: 'var(--accent-purple)' }} />
            <span className="badge badge-opinion">
              {obsidianOn ? 'Aktif (Opsiyonel)' : 'Devre Dışı — Sistem Çalışır'}
            </span>
          </div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
            Obsidian (İnsan Arayüzü)
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
            Notları oku, düzenle ve birbirine bağla
          </div>
        </button>

        <button
          type="button"
          onClick={() => setSelectedId('jev')}
          className="glass-card"
          style={{
            textAlign: 'left',
            padding: 14,
            cursor: 'pointer',
            opacity: jevOn ? 1 : 0.58,
            borderStyle: jevOn ? 'solid' : 'dashed',
            borderColor: selectedId === 'jev' ? 'var(--warning)' : undefined,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <Sparkles size={18} style={{ color: 'var(--warning)' }} />
            <span className="badge badge-warning">
              {jevOn ? 'Aktif (TypeSafe API)' : 'Devre Dışı — BM25 Çalışır'}
            </span>
          </div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
            Jev (Karar Motoru)
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
            İsteğe bağlı bağlam puanlama ve filtreleme
          </div>
        </button>
      </div>

      <div
        style={{
          padding: 14,
          borderRadius: 12,
          background: 'var(--glass-bg)',
          border: '1px solid var(--glass-border-strong)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <strong style={{ fontSize: '0.95rem' }}>{selected.title}</strong>
          <span className={`badge ${selected.required ? 'badge-verified' : 'badge-opinion'}`}>
            {selected.required ? 'Çekirdek Bileşen' : 'İsteğe Bağlı'}
          </span>
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--accent)', marginBottom: 6 }}>
          {selected.subtitle}
        </div>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          {selected.details}
        </p>
      </div>
    </div>
  );
};
