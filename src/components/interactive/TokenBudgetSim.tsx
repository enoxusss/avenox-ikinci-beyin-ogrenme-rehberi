import React, { useState } from 'react';
import { BudgetClient, computeBudget, ContextMode, PROFILES } from '../../lib/tokenBudget';
import { SimChip, SimShell } from './sim/SimShell';

const CLIENT_LABEL: Record<BudgetClient, string> = { claude: 'Claude Code', codex: 'Codex', antigravity: 'Antigravity' };

export const TokenBudgetSim: React.FC = () => {
  const [mode, setMode] = useState<ContextMode>('turn');
  const [contextChars, setContextChars] = useState(5000);
  const [companionChars, setCompanionChars] = useState(8000);
  const [turns, setTurns] = useState(20);
  const [client, setClient] = useState<BudgetClient>('claude');
  const [rulesChars, setRulesChars] = useState(2500);
  const [dedupe, setDedupe] = useState(true);

  const r = computeBudget({ mode, contextChars, companionChars, turns, client, rulesChars, dedupe });
  const max = Math.max(r.totalChars, 1);
  const openingTotal = dedupe ? r.sessionStartChars : r.sessionStartChars * turns;
  const turnTotal = r.totalChars - openingTotal;

  const applyProfile = (id: keyof typeof PROFILES) => {
    setMode(PROFILES[id].mode);
    setContextChars(PROFILES[id].contextChars);
  };

  return (
    <SimShell
      title="Token ve bağlam bütçesi"
      subtitle="Beyin karakter sınırlar; token sayısı yalnız kaba tahmindir (≈4 karakter = 1 token)."
      scope="Değerler beyin_v3_preferences.py ve beyin skill’indeki V3.20.0 varsayılanlarından alındı. Token sayısı ölçüm değil tahmindir; Türkçe metin genelde daha fazla token tutar."
    >
      <div className="sim-select-row" role="group" aria-label="Hazır profil">
        <span className="sim-label" style={{ width: '100%', marginBottom: 0 }}>Profil (preferences --profile)</span>
        <button type="button" className="sim-btn" aria-pressed={mode === 'turn' && contextChars === 5000} onClick={() => applyProfile('normal')}>normal</button>
        <button type="button" className="sim-btn" aria-pressed={mode === 'session' && contextChars === 2000} onClick={() => applyProfile('economical')}>economical (ekonomik)</button>
        <button type="button" className="sim-btn" aria-pressed={mode === 'off'} onClick={() => applyProfile('manual')}>manual</button>
      </div>
      <div className="sim-select-row" role="group" aria-label="İstemci">
        <span className="sim-label" style={{ width: '100%', marginBottom: 0 }}>İstemci</span>
        {(Object.keys(CLIENT_LABEL) as BudgetClient[]).map((c) => (
          <button key={c} type="button" className="sim-btn" aria-pressed={client === c} onClick={() => setClient(c)}>{CLIENT_LABEL[c]}</button>
        ))}
      </div>

      <div className="sim-grid sim-grid-2">
        <div className="sim-panel">
          <label className="sim-label" htmlFor="tb-mode">context_mode</label>
          <div className="sim-select-row" id="tb-mode" role="group" aria-label="context_mode">
            {(['turn', 'session', 'off'] as ContextMode[]).map((m) => (
              <button key={m} type="button" className="sim-btn" aria-pressed={mode === m} onClick={() => setMode(m)}>{m}</button>
            ))}
          </div>
          <label className="sim-label" htmlFor="tb-ctx">Tur başı context_chars: {contextChars}</label>
          <input id="tb-ctx" type="range" min={1000} max={12000} step={500} value={contextChars} onChange={(e) => setContextChars(+e.target.value)} style={{ width: '100%', accentColor: 'var(--accent)' }} />
          <label className="sim-label" htmlFor="tb-comp">Açılış (companion) bütçesi: {companionChars}</label>
          <input id="tb-comp" type="range" min={1000} max={24000} step={500} value={companionChars} onChange={(e) => setCompanionChars(+e.target.value)} style={{ width: '100%', accentColor: 'var(--accent)' }} />
          <label className="sim-label" htmlFor="tb-rules">Kurallar.md boyutu: {rulesChars} karakter</label>
          <input id="tb-rules" type="range" min={0} max={12000} step={250} value={rulesChars} onChange={(e) => setRulesChars(+e.target.value)} style={{ width: '100%', accentColor: 'var(--accent)' }} />
          <label className="sim-label" htmlFor="tb-turns">Oturumdaki mesaj sayısı: {turns}</label>
          <input id="tb-turns" type="range" min={1} max={80} value={turns} onChange={(e) => setTurns(+e.target.value)} style={{ width: '100%', accentColor: 'var(--accent)' }} />
          <label className="sim-btn" style={{ cursor: 'pointer', marginTop: 8 }}>
            <input type="checkbox" checked={dedupe} onChange={(e) => setDedupe(e.target.checked)} style={{ accentColor: 'var(--accent)' }} />
            Tekrar önleme açık (açılış konuşma başına bir kez)
          </label>
        </div>

        <div className="sim-panel">
          <h4>Bu oturumun ek bağlamı</h4>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 750, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
            {r.totalChars.toLocaleString('tr-TR')} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>karakter</span>
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>≈ {r.approxTokens.toLocaleString('tr-TR')} token (kaba tahmin)</div>
          <div style={{ display: 'flex', height: 16, borderRadius: 999, overflow: 'hidden', background: 'var(--surface-3)', margin: '12px 0 6px' }} aria-hidden="true">
            <div style={{ width: `${(openingTotal / max) * 100}%`, background: 'var(--accent-2)', transition: 'width .25s' }} />
            <div style={{ width: `${(turnTotal / max) * 100}%`, background: 'var(--accent)', transition: 'width .25s' }} />
          </div>
          <div style={{ display: 'flex', gap: 12, fontSize: '0.78rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
            <span><span style={{ display: 'inline-block', width: 9, height: 9, borderRadius: 3, background: 'var(--accent-2)' }} /> açılış {openingTotal.toLocaleString('tr-TR')}</span>
            <span><span style={{ display: 'inline-block', width: 9, height: 9, borderRadius: 3, background: 'var(--accent)' }} /> tur başı {turnTotal.toLocaleString('tr-TR')}</span>
          </div>
          <div style={{ display: 'grid', gap: 6, marginTop: 12, fontSize: '0.84rem' }}>
            {r.capped && <div><SimChip tone="warning">İstemci sınırı</SimChip> {client === 'claude' ? 'Claude Code 10.000+ karakterlik hook çıktısını dosyaya taşıyıp ~2.000’ini gösterir; Beyin 9.500’de tutar.' : 'Codex 10.000 baytı aşan bağlamın ortasını keser; Beyin altında tutar.'}</div>}
            {r.rulesTrimmedChars > 0 && <div><SimChip tone="warning">Kural kırpma</SimChip> {r.rulesTrimmedChars} karakter kural açılışa sığmıyor. Sabitlenmemiş maddeler kırpılır.</div>}
            {!dedupe && <div><SimChip tone="danger">Tekrar</SimChip> Açılış paketi her mesajda yeniden basılıyor (Antigravity’de 3.18.0 öncesi davranış).</div>}
            {mode === 'off' && <div><SimChip tone="muted">Kapalı</SimChip> Otomatik bağlam yok. Yerel kontroller ve açık <code>context</code> komutu çalışmaya devam eder.</div>}
          </div>
        </div>
      </div>
      <p className="sim-explain">
        Yerel kontroller (sync, doctor) model çağırmaz. Asıl token tüketimi modele eklenen bağlam ve ajanın kendi işidir. Ekonomik profil açılışta bir kez 2.000 karakter verir ve kontrolleri 15 dakikada bir yapar.
      </p>
    </SimShell>
  );
};
