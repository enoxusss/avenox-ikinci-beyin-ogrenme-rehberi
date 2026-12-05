import React, { useMemo, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useStepPlayer } from '../../hooks/useStepPlayer';
import { planUndo, WriteRow } from '../../lib/sessionUndo';
import { SimChip, SimShell } from './sim/SimShell';

const STEPS = ['Oturum', 'session-writes', 'session-undo planı', 'Plan ≠ geri alma', 'Kayıt kapsamı'];

const BASE_ROWS: WriteRow[] = [
  { seq: 1, note: '🏰 300-Projects/Faturam/Kararlar.md', session: 'S1', writer: 'cli', before: 'a0', after: 'a1', backup: true },
  { seq: 2, note: '🏰 300-Projects/Faturam/Kararlar.md', session: 'S1', writer: 'cli', before: 'a1', after: 'a2', backup: true },
  { seq: 3, note: '🔮 850-Companion/Kurallar.md', session: 'S1', writer: 'cli', before: 'k0', after: 'k1', backup: true },
  { seq: 5, note: '🔮 850-Companion/Journal.md', session: 'S1', writer: 'editor', before: 'j0', after: 'j1', backup: false },
  { seq: 6, note: 'Ozel/Saglik.md', session: 'S1', writer: 'cli', before: 'p0', after: 'p1', backup: true, private: true },
  { seq: 7, note: 'notes/Toplanti-2026-12-03.md', session: 'S1', writer: 'cli', before: 't0', after: 't1', backup: true },
];

const STATUS_META = {
  candidate: { label: 'candidate: geri alınabilir sürüm var', tone: 'success' as const },
  already_at_target: { label: 'already_at_target: zaten eski hâlinde', tone: 'muted' as const },
  skip: { label: 'skip', tone: 'warning' as const },
};

const REASON_TEXT = {
  chain_break: 'Araya başka bir oturumun yazımı girmiş (chain_break). Geri almak onun işini de silebilir.',
  not_cli: 'Editör yazımı. Aday yalnız oturumun kendi cli yazımlarıdır.',
  no_backup: 'Bayt bayt aynı yedek yok.',
};

export const SessionUndoSim: React.FC = () => {
  const player = useStepPlayer(STEPS.length, 3400);
  const [otherSession, setOtherSession] = useState(true);
  const [manualRevert, setManualRevert] = useState(true);

  const rows = useMemo(() => {
    const extra: WriteRow[] = otherSession ? [{ seq: 4, note: '🔮 850-Companion/Kurallar.md', session: 'S2', writer: 'cli', before: 'k1', after: 'k2', backup: true }] : [];
    return [...BASE_ROWS, ...extra].sort((a, b) => a.seq - b.seq);
  }, [otherSession]);
  const current: Record<string, string> = {
    '🏰 300-Projects/Faturam/Kararlar.md': 'a2',
    '🔮 850-Companion/Kurallar.md': otherSession ? 'k2' : 'k1',
    '🔮 850-Companion/Journal.md': 'j1',
    'Ozel/Saglik.md': 'p1',
    'notes/Toplanti-2026-12-03.md': manualRevert ? 't0' : 't1',
  };
  const plan = planUndo(rows, 'S1', current);
  const visible = rows.filter((r) => r.session === 'S1' && !r.private);

  return (
    <SimShell
      title="Oturumda ne değişti, neyi geri alabilirim?"
      subtitle="V3.20.0: session-writes yazımları listeler, session-undo yalnız plan çıkarır. Dosyalara dokunmaz."
      player={player}
      stepLabels={STEPS}
    >
      <div className="sim-select-row">
        <label className="sim-btn" style={{ cursor: 'pointer' }}>
          <input type="checkbox" checked={otherSession} onChange={(e) => setOtherSession(e.target.checked)} style={{ accentColor: 'var(--accent)' }} />
          Paralel oturum S2 de Kurallar.md’ye yazdı
        </label>
        <label className="sim-btn" style={{ cursor: 'pointer' }}>
          <input type="checkbox" checked={manualRevert} onChange={(e) => setManualRevert(e.target.checked)} style={{ accentColor: 'var(--accent)' }} />
          Toplantı notunu elle eski hâline döndürdüm
        </label>
      </div>

      <div className="sim-fade" key={player.step}>
        {player.step === 0 && (
          <pre className="sim-term">
            {rows.map((r) => (
              <div key={r.seq} className={r.session === 'S1' ? undefined : 't-warn'}>
                #{r.seq} {r.session} {r.writer.padEnd(6)} {r.private ? '(gizli not)' : r.note} <span className="t-dim">{r.before}→{r.after}</span>
              </div>
            ))}
          </pre>
        )}
        {player.step === 1 && (
          <>
            <pre className="sim-term">
              <span className="t-prompt">$</span> beyin.py session-writes --session S1{'\n'}
              {visible.map((r) => `  ${r.note}  (${r.writer})\n`).join('')}
              <span className="t-dim">  log: present · gizli notların yolu gösterilmez</span>
            </pre>
            <p className="sim-explain">
              Okuma senkronsuzdur ve yazmaz. Gizli not bilinmeyen not gibi görünür. Satırın notu yalnız kitle (varsayılan <code>internal</code>) o notun saklanan her sürümünü görebiliyorsa adlandırılır.
            </p>
          </>
        )}
        {player.step === 2 && (
          <>
            <div className="sim-explain" data-tone="success" style={{ marginTop: 0, marginBottom: 12 }}>
              <ShieldCheck size={15} style={{ verticalAlign: '-2px' }} /> <strong>changesFiles: false.</strong> Plan çıkarıldı, hiçbir dosya değişmedi.
            </div>
            <div className="sim-grid" style={{ gap: 8 }}>
              {plan.entries.map((e) => (
                <div key={e.note} className="sim-panel" style={{ padding: '10px 12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                    <code>{e.note}</code>
                    <SimChip tone={STATUS_META[e.status].tone}>{STATUS_META[e.status].label}</SimChip>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    {e.reason ? REASON_TEXT[e.reason] : e.status === 'candidate' ? `Hedef sürüm: ${e.restoreTo} · ownership: unverified` : 'İşlem gerekmez.'}
                  </div>
                </div>
              ))}
              {plan.hiddenCount > 0 && <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{plan.hiddenCount} gizli not plana hiç girmedi.</p>}
            </div>
          </>
        )}
        {player.step === 3 && (
          <table className="academy-table">
            <thead>
              <tr><th>Soru</th><th>session-undo (plan)</th><th>Gerçek geri alma</th></tr>
            </thead>
            <tbody>
              <tr><td>Dosya değişir mi?</td><td>Hayır</td><td>Evet, sen ya da ajan uygularsın</td></tr>
              <tr><td>Ne verir?</td><td>Her not için aday, sebep ve elde olan yedek</td><td>Notun eski içeriği yerine yazılır</td></tr>
              <tr><td>Sahiplik</td><td><code>unverified</code>: aynı baytı bir insan da yazmış olabilir</td><td>Kararı sen verirsin</td></tr>
              <tr><td>Önce ne yapılır?</td><td>Planı oku, <code>skip</code> sebeplerine bak</td><td>Kasa yedeği veya Git commit’i al, sonra tek tek uygula</td></tr>
            </tbody>
          </table>
        )}
        {player.step === 4 && (
          <div className="sim-grid sim-grid-2">
            <div className="sim-panel">
              <h4>Kayda girmeyebilecekler</h4>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.86rem' }}>
                <li>Kabuk komutuyla yapılan düzenlemeler (örn. <code>sed</code>)</li>
                <li>Gözlenmeyen editör yazımları, başka cihazlar, yedekler</li>
                <li>30 günü geçmiş yazım satırları (saklama politikası)</li>
              </ul>
            </div>
            <div className="sim-panel">
              <h4>“Kayıt yok” ≠ “değişmedi”</h4>
              <p><code>log: absent</code> kayıt bulunmadığını, <code>unavailable</code> okunamadığını söyler. İkisi de dosyanın değişmediğini kanıtlamaz. Eksik kanıtı başarı diye okuma.</p>
            </div>
          </div>
        )}
      </div>
    </SimShell>
  );
};
