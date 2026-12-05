import React, { useState } from 'react';
import { Folder, FolderOpen } from 'lucide-react';
import { OperatingSystem } from '../../types/academy';
import { useStepPlayer } from '../../hooks/useStepPlayer';
import { SimChip, SimShell } from './sim/SimShell';

const V = '3.20.0';

function env(os: OperatingSystem) {
  const win = os === 'windows';
  return {
    shell: win ? 'PowerShell' : os === 'macos' ? 'Terminal (zsh)' : 'Terminal (bash)',
    py: win ? 'py -3' : 'python3',
    pkg: win ? `C:\\Users\\deniz\\Downloads\\beyin-v3-${V}` : `~/Downloads/beyin-v3-${V}`,
    vault: win ? 'C:\\Notlar\\Beynim' : os === 'macos' ? '/Users/deniz/Notlar/Beynim' : '/home/deniz/Notlar/Beynim',
    hash: win ? `Get-FileHash .\\beyin-v3-${V}.zip -Algorithm SHA256` : os === 'macos' ? `shasum -a 256 beyin-v3-${V}.zip` : `sha256sum beyin-v3-${V}.zip`,
    wrongHash: win ? `certutil -hashfile beyin-v3-${V}.zip MD5` : `md5 beyin-v3-${V}.zip`,
    prompt: win ? 'PS' : '$',
  };
}

type Where = 'pkg' | 'vault' | 'downloads';

const STEPS = ['Doğru dosyalar', 'SHA-256', 'Klasör seç', 'Kurucuyu çalıştır', 'Kasada doctor', 'İstemci ve güven'];

export const InstallLab: React.FC<{ os: OperatingSystem }> = ({ os }) => {
  const e = env(os);
  const player = useStepPlayer(STEPS.length, 4000);
  const [asset, setAsset] = useState<'zip' | 'source' | null>(null);
  const [hashCmd, setHashCmd] = useState<'ok' | 'wrong' | null>(null);
  const [where, setWhere] = useState<Where | null>(null);
  const [withVault, setWithVault] = useState(true);

  const cwd = where === 'pkg' ? e.pkg : where === 'vault' ? e.vault : where === 'downloads' ? (os === 'windows' ? 'C:\\Users\\deniz\\Downloads' : '~/Downloads') : '?';

  const runInstall = () => {
    if (where !== 'pkg') {
      return (
        <>
          <div className="t-err">{os === 'windows' ? 'C:\\...\\python.exe' : 'python3'}: can't open file '{cwd}{os === 'windows' ? '\\' : '/'}scripts{os === 'windows' ? '\\' : '/'}install_v3.py': [Errno 2] No such file or directory</div>
          <div className="t-dim"># Kurucu paket klasöründe. Sen başka klasördesin.</div>
        </>
      );
    }
    if (!withVault) {
      return <div className="t-err">install_v3.py: error: --vault gerekli (kurulacak kasa klasörünü belirt)</div>;
    }
    return (
      <>
        <div className="t-ok">✓ Paket doğrulandı · V{V}</div>
        <div className="t-ok">✓ Motor, istemci bağlantıları ve beş başlangıç skill’i kasaya yerleşti</div>
        <div className="t-dim">  state: {os === 'windows' ? '%LOCALAPPDATA%\\beyin-v3\\…' : os === 'macos' ? '~/Library/Application Support/beyin-v3/…' : '~/.local/state/beyin-v3/…'}</div>
        <div className="t-warn">! İstemcide klasör ve hook güven incelemesini tamamla, sonra yeni oturum aç</div>
      </>
    );
  };

  return (
    <SimShell
      title={`Kurulum laboratuvarı · ${os === 'windows' ? 'Windows' : os === 'macos' ? 'macOS' : 'Linux'}`}
      subtitle={`Terminal: ${e.shell}. İşletim sistemini üst çubuktan değiştirebilirsin. Paket klasörü ile kasa klasörü iki ayrı yerdir.`}
      scope="Sahte bir terminal. Hiçbir komut gerçekten çalışmaz, dosya indirilmez veya yazılmaz."
      player={player}
      stepLabels={STEPS}
    >
      <div className="sim-grid" style={{ gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.6fr)', gap: 14 }}>
        <div className="sim-panel" aria-label="Klasörler">
          <h4>Bilgisayarındaki iki klasör</h4>
          <div style={{ fontSize: '0.84rem', lineHeight: 1.6 }}>
            <div style={{ fontWeight: 650, display: 'flex', alignItems: 'center', gap: 6, color: where === 'pkg' ? 'var(--accent)' : undefined }}>
              {where === 'pkg' ? <FolderOpen size={15} /> : <Folder size={15} />} Paket (açılmış ZIP)
            </div>
            <code style={{ fontSize: '0.74rem' }}>{e.pkg}</code>
            <div style={{ paddingLeft: 20, color: 'var(--text-muted)' }}>scripts/install_v3.py<br />template/ · VERSION</div>
            <div style={{ fontWeight: 650, display: 'flex', alignItems: 'center', gap: 6, marginTop: 10, color: where === 'vault' ? 'var(--accent)' : undefined }}>
              {where === 'vault' ? <FolderOpen size={15} /> : <Folder size={15} />} Kasa (notların)
            </div>
            <code style={{ fontSize: '0.74rem' }}>{e.vault}</code>
            <div style={{ paddingLeft: 20, color: 'var(--text-muted)' }}>{player.step >= 4 ? 'beyin.py · .claude/ · .agents/ · 🔮 850-Companion/' : '(kurulumdan önce boş olabilir)'}</div>
          </div>
        </div>

        <div className="sim-fade" key={player.step}>
          {player.step === 0 && (
            <>
              <p style={{ fontSize: '0.92rem', marginTop: 0 }}>Releases sayfasında hangisini indirmelisin?</p>
              <div className="sim-select-row">
                <button type="button" className="sim-btn" aria-pressed={asset === 'zip'} onClick={() => setAsset('zip')}>beyin-v3-{V}.zip + .sha256</button>
                <button type="button" className="sim-btn" aria-pressed={asset === 'source'} onClick={() => setAsset('source')}>Source code (zip)</button>
              </div>
              {asset && (
                <p className="sim-explain" data-tone={asset === 'zip' ? 'success' : 'danger'}>
                  {asset === 'zip'
                    ? 'Doğru. Yayın paketi ve yanındaki SHA-256 dosyası. Kurucu bu paketi bekler.'
                    : 'GitHub’ın otomatik “Source code” arşivi yayın paketi değildir. README açıkça seçmemeni söyler.'}
                </p>
              )}
            </>
          )}
          {player.step === 1 && (
            <>
              <p style={{ fontSize: '0.92rem', marginTop: 0 }}>ZIP’in indirildiği klasörde hangi komutla doğrularsın?</p>
              <div className="sim-select-row">
                <button type="button" className="sim-btn" aria-pressed={hashCmd === 'ok'} onClick={() => setHashCmd('ok')}><code>{e.hash}</code></button>
                <button type="button" className="sim-btn" aria-pressed={hashCmd === 'wrong'} onClick={() => setHashCmd('wrong')}><code>{e.wrongHash}</code></button>
              </div>
              {hashCmd && (
                <pre className="sim-term">
                  <span className="t-prompt">{e.prompt}</span> {hashCmd === 'ok' ? e.hash : e.wrongHash}
                  {'\n'}
                  {hashCmd === 'ok' ? (
                    <><span className="t-ok">SHA256  9F2C…A41E</span>{'\n'}<span className="t-dim"># .sha256 dosyasındaki değerle karakter karakter aynı olmalı</span></>
                  ) : (
                    <span className="t-warn">MD5 farklı bir algoritma. Yayınlanan değer SHA-256, karşılaştırma anlamsız.</span>
                  )}
                </pre>
              )}
              <p className="sim-explain">Eşleşme paketin indirme sırasında bozulmadığını ve yayınlanan dosya olduğunu gösterir. İçeriğin “güvenli” olduğunu tek başına kanıtlamaz; kaynağa güven ayrı bir karardır.</p>
            </>
          )}
          {player.step === 2 && (
            <>
              <p style={{ fontSize: '0.92rem', marginTop: 0 }}>Kurucuyu çalıştırmadan önce terminalde hangi klasörde olmalısın?</p>
              <div className="sim-select-row">
                <button type="button" className="sim-btn" aria-pressed={where === 'pkg'} onClick={() => setWhere('pkg')}>Açılmış paket klasörü</button>
                <button type="button" className="sim-btn" aria-pressed={where === 'vault'} onClick={() => setWhere('vault')}>Kasa (Beynim)</button>
                <button type="button" className="sim-btn" aria-pressed={where === 'downloads'} onClick={() => setWhere('downloads')}>İndirilenler</button>
              </div>
              <pre className="sim-term"><span className="t-prompt">{e.prompt}</span> cd "{cwd}"</pre>
            </>
          )}
          {player.step === 3 && (
            <>
              <label className="sim-btn" style={{ cursor: 'pointer', marginBottom: 10 }}>
                <input type="checkbox" checked={withVault} onChange={(ev) => setWithVault(ev.target.checked)} style={{ accentColor: 'var(--accent)' }} /> <code>--vault</code> ver
              </label>
              <pre className="sim-term">
                <span className="t-dim">{cwd}</span>{'\n'}
                <span className="t-prompt">{e.prompt}</span> {e.py} scripts/install_v3.py{withVault ? ` --vault "${e.vault}"` : ''}
                {'\n'}
                {runInstall()}
              </pre>
              {where !== 'pkg' && <p className="sim-explain" data-tone="warning">2. adıma dön ve paket klasörünü seç. Hata Python’un değil, klasörün: <code>scripts/install_v3.py</code> göreli yolu bulunduğun klasöre göre aranır.</p>}
            </>
          )}
          {player.step === 4 && (
            <pre className="sim-term">
              <span className="t-prompt">{e.prompt}</span> cd "{e.vault}"{'\n'}
              <span className="t-prompt">{e.prompt}</span> {e.py} beyin.py doctor --human{'\n'}
              <span className="t-ok">Her şey yolunda.</span>{'\n'}
              <span className="t-dim">Beyin {V} · hook_paths: ok · kuyruk boş</span>{'\n'}
              <span className="t-dim">Hiç oturum gözlenmemiş istemciler: Claude Code, Codex (normal: henüz oturum açmadın)</span>
            </pre>
          )}
          {player.step === 5 && (
            <div className="sim-grid" style={{ gap: 8 }}>
              <div className="sim-panel"><SimChip tone="accent">Claude Code</SimChip> Kasada yeni oturum aç. Proje ayarlarının hook’larını incele.</div>
              <div className="sim-panel"><SimChip tone="accent">Codex</SimChip> Klasöre güven, sonra <code>/hooks</code> ekranında yeni tanımları incele ve onayla. Ardından yeni oturum.</div>
              <div className="sim-panel"><SimChip tone="accent">Antigravity</SimChip> Kasayı workspace olarak aç ve klasöre güven.</div>
              <p className="sim-explain">Önce <strong>manuel test</strong> (“Örnek bir kararı kaydet”, yeni oturumda geri sor), sonra <strong>otomatik hook testi</strong> (hiçbir şey söylemeden ilk mesajda açılış bağlamı geliyor mu?). İkisi ayrı şeyleri kanıtlar.</p>
            </div>
          )}
        </div>
      </div>
    </SimShell>
  );
};
