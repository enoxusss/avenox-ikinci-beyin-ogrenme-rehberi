import React, { useRef, useState } from 'react';
import { ArrowRight, FolderClosed, PackageOpen, Play, RotateCcw, Terminal } from 'lucide-react';
import type { OperatingSystem } from '../../types/academy';
import { getSetupSteps } from '../../data/setupSteps';

const phases = [
  { label: 'ZIP’i doğrula', text: 'ZIP ve SHA-256 dosyası geçici indirme klasöründe. Özetler eşleşince paketi aç.', location: 'download' },
  { label: 'Paket köküne geç', text: 'Terminal, scripts/install_v3.py ve manifest.json dosyalarının bulunduğu paket kökünde.', location: 'package' },
  { label: 'Kurucuyu çalıştır', text: 'Terminal pakette kalır. --vault, kurucunun dosyaları yazacağı hedef kasa yolunu taşır.', location: 'package' },
  { label: 'Kasada doctor çalıştır', text: 'Kurulum bitince terminal kasaya geçer. Buradaki beyin.py sağlık ve ayar komutlarını çalıştırır.', location: 'vault' },
] as const;

export function SetupWalkthrough({ os = 'windows', vaultName = 'Beynim', pythonFallback = false }: {
  os?: OperatingSystem;
  vaultName?: string;
  pythonFallback?: boolean;
}) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [result, setResult] = useState<'mismatch' | 'wrong-folder' | 'success'>();
  const phaseButtons = useRef<HTMLDivElement>(null);
  const phase = phases[phaseIndex];
  const last = phaseIndex === phases.length - 1;
  const py = os === 'windows' ? (pythonFallback ? 'python' : 'py -3') : 'python3';
  const windows = os === 'windows';
  const steps = getSetupSteps(os, 'codex', vaultName, pythonFallback);

  function go(index: number) {
    setPhaseIndex(index);
    setResult(undefined);
  }

  function advance(index: number) {
    go(index);
    phaseButtons.current?.querySelectorAll('button')[index]?.focus();
  }

  const check = result === 'mismatch'
    ? 'SHA-256 uyusmuyor'
    : result === 'wrong-folder'
      ? steps[2].troubleshooting[0].symptom
      : result === 'success'
        ? [steps[1].commands.at(-1)!.expected, steps[2].commands[0].expected, '{"status": "installed", "trust_review_required": true, …}', steps[3].commands[1].expected][phaseIndex]
        : undefined;
  const sampleCommand = [
    windows ? 'Get-FileHash -Algorithm SHA256' : os === 'macos' ? 'shasum -a 256' : 'sha256sum',
    windows ? 'Test-Path ./scripts/install_v3.py' : 'test -f ./scripts/install_v3.py',
    py + ' scripts/install_v3.py --vault ' + (windows ? '"$vaultPath"' : '"$vault_path"'),
    py + ' beyin.py doctor --human',
  ][phaseIndex];
  const resultLabel = result === 'success' ? 'Başarılı örnek' : result ? 'Hata örneği' : 'Komut hazır';

  return (
    <section className="glass-card setup-simulator" aria-label="Kurulum provası">
      <h2>Kurulum provası</h2>
      <p>Adımları burada dene. Örnek çıktılar tarayıcıda gösterilir. Bilgisayarında komut çalışmaz.</p>
      <div className="setup-flow-tabs" ref={phaseButtons} role="group" aria-label="Prova adımları">
        {phases.map(({ label }, index) =>
          <button className="btn" key={label} type="button" aria-pressed={phaseIndex === index} onClick={() => go(index)}>
            {label}
          </button>
        )}
      </div>
      <div className="setup-flow" data-transfer={phaseIndex === 2 && result === 'success' ? '' : undefined}>
        <div className="setup-flow-node" data-current={phase.location !== 'vault' ? '' : undefined}>
          <strong><PackageOpen aria-hidden size={18} /> Kurulum paketi</strong>
          <code>{phaseIndex === 0 ? 'beyin-v3-….zip + .sha256' : 'paket/scripts/install_v3.py'}</code>
          {phase.location !== 'vault' && <span className="setup-terminal-marker"><Terminal aria-hidden size={14} /> Terminal burada</span>}
        </div>
        <div className="setup-flow-arrow" aria-label="Kurulum hedefi"><ArrowRight aria-hidden size={24} /><code>--vault</code></div>
        <div className="setup-flow-node" data-current={phase.location === 'vault' ? '' : undefined}>
          <strong><FolderClosed aria-hidden size={18} /> Hedef kasa</strong>
          <code>{vaultName}/{phaseIndex === 3 || (phaseIndex === 2 && result === 'success') ? 'beyin.py' : ''}</code>
          {phase.location === 'vault' && <span className="setup-terminal-marker"><Terminal aria-hidden size={14} /> Terminal burada</span>}
        </div>
      </div>
      <p className="setup-flow-detail">{phase.text}</p>
      <div className="setup-toolbar">
        <button type="button" className="btn btn-primary" onClick={() => setResult('success')}>
          <Play aria-hidden size={15} /> {result === 'wrong-folder' ? 'Pakete dön ve komutu çalıştır' : result === 'mismatch' ? 'Eşleşen dosyalarla tekrar dene' : 'Örnek komutu çalıştır'}
        </button>
        {phaseIndex === 0 && <button type="button" className="btn" onClick={() => setResult('mismatch')}>Özetler farklıysa</button>}
        {phaseIndex === 2 && <button type="button" className="btn" onClick={() => setResult('wrong-folder')}>Kasada çalıştırmayı dene</button>}
        {result === 'success' && !last && <button type="button" className="btn" onClick={() => advance(phaseIndex + 1)}>Sonraki prova adımı <ArrowRight aria-hidden size={15} /></button>}
        {result === 'success' && last && <button type="button" className="btn" onClick={() => advance(0)}><RotateCcw aria-hidden size={15} /> Baştan dene</button>}
      </div>
      <div className="setup-sim-terminal" aria-live="polite" data-result={result}>
        <div className="setup-sim-terminal-header">
          <Terminal aria-hidden size={15} /> <span>Örnek terminal</span> <span>{resultLabel}</span>
        </div>
        <pre><code>{sampleCommand}{check && '\n\n' + check}</code></pre>
        {result === 'wrong-folder' && <p>Terminal kasadayken Python betiği kasanın içinde aradı. Paket köküne dönüp aynı komutu oradan çalıştır.</p>}
        {result === 'mismatch' && <p>Bu noktada arşiv açılmaz. Resmî sayfadan aynı sürümün iki dosyasını tekrar indir.</p>}
        {result === 'success' && last && <p>Yeni bir kasada istemci olayının henüz görülmemesi beklenir. Gerçek kurulumda sırada istemci bağlantısı var.</p>}
      </div>
    </section>
  );
}

