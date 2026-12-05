import React from 'react';
import { useStepPlayer } from '../../hooks/useStepPlayer';
import { SimChip, SimShell } from './sim/SimShell';
import { FlowDiagram, FlowLink, FlowNode } from './sim/FlowDiagram';

const NODES: FlowNode[] = [
  { id: 'prompt', label: 'Senin mesajın', sub: 'istemcide', x: 4, y: 40 },
  { id: 'hook', label: 'Hook', sub: 'UserPromptSubmit', x: 156, y: 40 },
  { id: 'search', label: 'Yerel arama', sub: 'SQLite FTS5', x: 308, y: 40 },
  { id: 'filter', label: 'Filtreler', sub: 'gizlilik · güncellik', x: 460, y: 40 },
  { id: 'budget', label: 'Bütçe', sub: 'context_chars', x: 612, y: 40 },
  { id: 'model', label: 'Model', sub: 'mesaj + bağlam', x: 764, y: 40, tone: 'tip' },
  { id: 'vault', label: 'Markdown notları', sub: 'kasa', x: 308, y: 128 },
];

const LINKS: FlowLink[] = [
  { id: 'p-h', from: 'prompt', to: 'hook' },
  { id: 'h-s', from: 'hook', to: 'search' },
  { id: 'v-s', from: 'vault', to: 'search', dir: 'v' },
  { id: 's-f', from: 'search', to: 'filter' },
  { id: 'f-b', from: 'filter', to: 'budget' },
  { id: 'b-m', from: 'budget', to: 'model', tone: 'tip' },
];

const STEPS = [
  { label: 'Mesaj', nodes: ['prompt'], links: [] as string[] },
  { label: 'Hook', nodes: ['prompt', 'hook'], links: ['p-h'] },
  { label: 'Arama', nodes: ['hook', 'search', 'vault'], links: ['h-s', 'v-s'] },
  { label: 'Filtre', nodes: ['search', 'filter'], links: ['s-f'] },
  { label: 'Bütçe', nodes: ['filter', 'budget'], links: ['f-b'] },
  { label: 'Model', nodes: ['budget', 'model'], links: ['b-m'] },
];

const CANDIDATES = [
  { title: 'Faturam · ödeme kararı', path: '🏰 300-Projects/Faturam/Kararlar.md', score: 9.1, note: 'Güncel karar: iyzico', state: 'keep' },
  { title: 'Faturam · eski ödeme denemesi', path: '🏰 300-Projects/Faturam/Arsiv-Stripe.md', score: 7.4, note: 'supersedes ile geçersiz', state: 'superseded' },
  { title: 'Banka hesap notları', path: 'Ozel/Banka.md', score: 6.8, note: 'visibility: private', state: 'private' },
  { title: 'Genel: ödeme API güvenliği', path: '🧠 500-Knowledge/odeme-guvenligi.md', score: 4.2, note: 'İlgili, kısmen', state: 'keep' },
];

export const HookPipelineSim: React.FC = () => {
  const player = useStepPlayer(STEPS.length, 2600);
  const s = STEPS[player.step];

  return (
    <SimShell
      title="Bir prompt hafızayla nasıl buluşur?"
      subtitle="Mesaj modele gitmeden önce yerel hook ilgili notları arar, süzer ve bütçeye sığdırır."
      player={player}
      stepLabels={STEPS.map((x) => x.label)}
    >
      <FlowDiagram
          pulseKey={player.step}
          title="Prompt işleme hattı"
          width={896}
          height={180}
          nodes={NODES}
          links={LINKS}
          active={new Set(s.nodes)}
          activeLinks={new Set(s.links)}
        />

      <div className="sim-panel sim-fade" key={player.step} style={{ marginTop: 12 }}>
        {player.step === 0 && (
          <>
            <h4>1 · Sen yazıyorsun</h4>
            <pre className="sim-term">
              <span className="t-prompt">›</span> Faturam projesinde hangi ödeme sağlayıcısını seçmiştik, neden?
            </pre>
            <p style={{ marginTop: 10 }}>
              Model henüz hiçbir şey görmedi. Kasa içinde açılmış oturumda istemci, mesajı modele göndermeden önce kayıtlı hook’u çalıştırır.
            </p>
          </>
        )}
        {player.step === 1 && (
          <>
            <h4>2 · Hook tetiklenir</h4>
            <p>
              Claude Code ve Codex’te olay adı <code>UserPromptSubmit</code>, Antigravity’de <code>PreInvocation</code>. Komut kasadaki <code>beyin_v3_hook.py</code> dosyasını yerel Python ile çalıştırır. Model çağrılmaz ve ağa çıkılmaz.
            </p>
            <p>
              <SimChip tone="warning">Dikkat</SimChip> Hook çalışması istemcinin güven onayına bağlıdır. Klasöre güvenmek ile hook’lara güvenmek ayrı onaylardır. Codex’te yeni tanımları <code>/hooks</code> ekranında incelersin.
            </p>
          </>
        )}
        {player.step === 2 && (
          <>
            <h4>3 · Yerel arama (gömme yok, kelime tabanlı)</h4>
            <p>
              Sorgu normalize edilir. Türkçe ekler köke indirgenir (ör. <code>sağlayıcısını → sağlayıcı</code>), dolgu kelimeleri atılır. SQLite FTS5 ve BM25 puanlamasıyla adaylar sıralanır.
            </p>
            <div className="sim-grid" style={{ gap: 8 }}>
              {CANDIDATES.map((c) => (
                <div key={c.path} style={{ display: 'flex', justifyContent: 'space-between', gap: 10, fontSize: '0.86rem' }}>
                  <span><strong>{c.title}</strong> <span style={{ color: 'var(--text-muted)' }}>· {c.path}</span></span>
                  <SimChip tone="muted">puan {c.score}</SimChip>
                </div>
              ))}
            </div>
          </>
        )}
        {player.step === 3 && (
          <>
            <h4>4 · Filtreler puanlamadan önce uygulanır</h4>
            <div className="sim-grid" style={{ gap: 8 }}>
              {CANDIDATES.map((c) => (
                <div key={c.path} style={{ display: 'flex', justifyContent: 'space-between', gap: 10, fontSize: '0.86rem', opacity: c.state === 'keep' ? 1 : 0.6 }}>
                  <span style={{ textDecoration: c.state === 'keep' ? 'none' : 'line-through' }}>{c.title}</span>
                  <SimChip tone={c.state === 'keep' ? 'success' : c.state === 'private' ? 'danger' : 'warning'}>{c.note}</SimChip>
                </div>
              ))}
            </div>
            <p style={{ marginTop: 10 }}>
              Gizli (<code>visibility: private</code>) ve güvenilmeyen kayıtlar otomatik bağlama girmez. Yerini yeni karara bırakmış eski not (<code>supersedes</code>) düşer. Proje filtresi tam eşleşmeyle çalışır.
            </p>
          </>
        )}
        {player.step === 4 && (
          <>
            <h4>5 · Karakter bütçesi</h4>
            <p>
              Normal profilde tur başına en çok <strong>5000 karakter</strong> eklenir. Claude Code’da bağlam 9500 karakterde, Codex’te 10.000 baytın altında tutulur, çünkü istemciler daha uzun hook çıktısını kırpar. Uzun notta eşleşmenin çevresi seçilir.
            </p>
            <pre className="sim-term">
              <span className="t-dim">bütçe</span> 5000 · <span className="t-ok">kullanılan</span> 1180 · <span className="t-warn">unmatched_terms</span>: ["neden"]
            </pre>
            <p style={{ marginTop: 10 }}>
              <code>unmatched_terms</code> (V3.18.0+), teslim edilen kayıtlarda geçmeyen soru kelimelerini bildirir. Ajan, konusu benzeyen ama cevabı içermeyen bağlamı böyle fark eder.
            </p>
          </>
        )}
        {player.step === 5 && (
          <>
            <h4>6 · Model mesajla birlikte kısa bağlamı görür</h4>
            <pre className="sim-term">
{`[Beyin bağlamı · kaynaklı]
- Faturam/Kararlar.md: Ödeme sağlayıcısı iyzico (2026-11-02).
  Gerekçe: TL taksit desteği, mevcut hesap.
- odeme-guvenligi.md: Webhook imzasını doğrula.`}
            </pre>
            <p style={{ marginTop: 10 }}>
              Model cevabını bu kaynaklara dayandırabilir ve dosya yolunu gösterebilir. Bağlam bir öneridir, garanti değildir. Önemli kararlarda kaynağı açtır.
            </p>
          </>
        )}
      </div>
    </SimShell>
  );
};
