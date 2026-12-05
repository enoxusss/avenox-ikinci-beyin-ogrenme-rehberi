import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play, RotateCcw, Sparkles } from 'lucide-react';

interface SimStep {
  step: number;
  title: string;
  sessionLabel: string;
  whatHappens: string;
  terminalOutput: string;
  fileState: string;
  tokenNote: string;
}

const STEPS: SimStep[] = [
  {
    step: 1,
    title: 'Oturum 1: Mimari Karar Alınıyor',
    sessionLabel: 'Codex Oturumu #1 (Pazartesi 10:15)',
    whatHappens:
      'Sipariş projesi için Drizzle ORM seçildi. Ekip, mevcut şema dosyasındaki kullanımı kararın kaynağı olarak kaydediyor. Bu oturumun konuşması yeni bir sohbete kendiliğinden aktarılmış sayılmaz.',
    terminalOutput: `$ codex
> Kullanıcı: "Bu projede Prisma yerine Drizzle ORM kullanalım,
  src/db/schema.ts dosyasında mevcut şemayı incele."
> Codex: Drizzle şeması oluşturuldu (src/db/schema.ts).`,
    fileState: `daily/v3/2026-11-24.md  [Henüz yazılmadı]
memory.sqlite3          [Eski indeks]`,
    tokenNote: 'Aktif sohbet bu oturumun bağlamına dahil. Yeni oturumdaki dosya erişimi ayrı sınanır.',
  },
  {
    step: 2,
    title: 'Oturum Sonu: Receipt (Makbuz) & Günlük Kayıt',
    sessionLabel: 'Codex Oturumu #1 Kapanışı',
    whatHappens:
      'Açık beyin becerisi isteğiyle karar, gerekçe ve dosya referansı yazılır. İş sonucu kaydı yapılan değişikliği kaynakla gösterir.',
    terminalOutput: `$ py -3 C:/Users/Kullanici/Beynim/beyin.py ...
[receipt] Kaydedildi -> daily/v3/2026-11-24.md
[ref] src/db/schema.ts
[kontrol] Örnek kayıt dosyada açıldı ✓`,
    fileState: `+ daily/v3/2026-11-24.md
  - Karar: Proje mevcut Drizzle ORM şemasını kullanacak.
  - Proje: siparis-api | Ref: src/db/schema.ts`,
    tokenNote: 'Kısa karar, gerekçe ve kaynak yolu kaydedilir. Token sayısı metne ve modele göre değişir.',
  },
  {
    step: 3,
    title: 'İndeksleme & Bilgi Damıtma (SQLite + Knowledge)',
    sessionLabel: 'Yerel eşitleme ve bilgi notu',
    whatHappens:
      'V3 yerel eşitlemeyle güncel notları arama için hazırlar. Bu örnekte kalıcı karar ayrıca bir bilgi notu olarak düzenlendi.',
    terminalOutput: `[sync] Örnek indekslenen terimler: "drizzle", "prisma", "orm", "siparis-api"
[knowledge] Güncellendi: knowledge/concepts/siparis-api-stack.md
`,
    fileState: `knowledge/concepts/siparis-api-stack.md  [Güncel]
memory.sqlite3  [Yerel arama durumu güncel]`,
    tokenNote: 'İndeksleme tamamen yerel Python + SQLite ile yapılır; sıfır API token harcar.',
  },
  {
    step: 4,
    title: 'Oturum 2: 5 Gün Sonra Yeni Codex Penceresi',
    sessionLabel: 'Codex Oturumu #2 (Cumartesi 19:40)',
    whatHappens:
      'Yeni oturumda beyin becerisini açıkça çağır. Ajan bu örnekte mevcut proje kararını kasadaki bilgi notundan bulur.',
    terminalOutput: `$ codex
> Kullanıcı: "Beyin becerisiyle siparis-api şema kararını kaynağıyla bul."
[beyin] BM25 sorgusu: "siparis-api tablo" -> 1 yüksek eşleşme
[context] Yüklendi: knowledge/concepts/siparis-api-stack.md (kaynaklı)`,
    fileState: `Okunan not: knowledge/concepts/siparis-api-stack.md`,
    tokenNote: 'Bu sorguya ilgili notun bir bölümü eklenir. Dönen kaynağı dosyada açarak kontrol et.',
  },
  {
    step: 5,
    title: 'Sonuç: Kaynak ve çıktı kontrolü',
    sessionLabel: 'Codex Oturumu #2 Yanıtı',
    whatHappens:
      'Ajan kararın kaynağını verir. İlgili kod değişikliği istenirse notu, uygulama farkını ve test sonucunu ayrı ayrı incele.',
    terminalOutput: `> Codex: "siparis-api-stack.md kaydına göre projede Drizzle ORM
  kullanıyoruz. Kaynak dosya: src/db/schema.ts."`,
    fileState: `knowledge/concepts/siparis-api-stack.md [Kaynak gösterildi]`,
    tokenNote: 'Başarı ölçütü, dönen kararın ve dosya yolunun diskteki kayıtla eşleşmesi.',
  },
];

export const CodexMemorySimulator: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const current = STEPS[idx];

  return (
    <div
      className="glass-card"
      style={{
        padding: 20,
        margin: '1.5rem 0',
        borderColor: 'rgba(56, 189, 248, 0.35)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 10,
          marginBottom: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Play size={18} style={{ color: 'var(--accent)' }} />
          <strong style={{ fontSize: '1.02rem' }}>
            Codex Hafıza Yaşam Döngüsü Simülatörü (5 Adım)
          </strong>
        </div>
        <span className="badge badge-warning">
          Eğitim Simülasyonu — Canlı Codex Bağlantısı Değildir
        </span>
      </div>

      <p style={{ margin: '0 0 14px', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
        Bu bileşen, gerçek bir Codex bağlantısı kurmadan önce İkinci Beyin&apos;in bir bilgiyi oturumlar arasında nasıl kaydettiğini ve geri çağırdığını adım adım deneyimlemen için hazırlanmış etkileşimli bir simülasyondur.
      </p>

      {/* Stepper pills */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
        {STEPS.map((s, i) => (
          <button
            key={s.step}
            type="button"
            className="btn"
            onClick={() => setIdx(i)}
            style={{
              padding: '6px 11px',
              fontSize: '0.8rem',
              background: i === idx ? 'var(--accent-soft)' : undefined,
              borderColor: i === idx ? 'var(--accent)' : undefined,
              color: i === idx ? 'var(--text-primary)' : 'var(--text-muted)',
            }}
          >
            {s.step}. {s.title.split(':')[0]}
          </button>
        ))}
      </div>

      <div
        key={current.step}
        className="animate-in"
        style={{
          padding: 16,
          borderRadius: 14,
          background: 'var(--glass-bg)',
          border: '1px solid var(--glass-border)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
          <strong style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>
            Adım {current.step}/5 — {current.title}
          </strong>
          <span className="badge badge-accent">{current.sessionLabel}</span>
        </div>

        <p style={{ margin: '0 0 14px', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
          {current.whatHappens}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
          <div className="code-box" style={{ margin: 0 }}>
            <div className="code-box-header">
              <span>Sanal Terminal / Ajan Akışı</span>
            </div>
            <pre style={{ fontSize: '0.79rem' }}>
              <code>{current.terminalOutput}</code>
            </pre>
          </div>
          <div className="code-box" style={{ margin: 0 }}>
            <div className="code-box-header">
              <span>Yerel Disk &amp; Hafıza Durumu</span>
            </div>
            <pre style={{ fontSize: '0.79rem' }}>
              <code>{current.fileState}</code>
            </pre>
          </div>
        </div>

        <div
          style={{
            marginTop: 12,
            padding: '9px 12px',
            borderRadius: 10,
            background: 'var(--accent-soft)',
            fontSize: '0.84rem',
            color: 'var(--text-primary)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Sparkles size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
          <span>
            <strong>Bağlam &amp; Token Notu:</strong> {current.tokenNote}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14 }}>
        <button
          type="button"
          className="btn"
          disabled={idx === 0}
          style={{ opacity: idx === 0 ? 0.5 : 1 }}
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
        >
          <ChevronLeft size={16} />
          Önceki Adım
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          {idx === STEPS.length - 1 ? (
            <button type="button" className="btn btn-primary" onClick={() => setIdx(0)}>
              <RotateCcw size={15} />
              Başa Sar
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setIdx((i) => Math.min(STEPS.length - 1, i + 1))}
            >
              Sonraki Adım
              <ChevronRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
