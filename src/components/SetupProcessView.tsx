import React, { useState } from 'react';
import { ArrowRight, Bot, Check, CheckCircle2, Folder, Laptop, Rocket, Terminal } from 'lucide-react';
import type { AgentPlatform, OperatingSystem } from '../types/academy';
import { AGENT_LABELS, AGENT_PLATFORMS, OPERATING_SYSTEM_LABELS, OPERATING_SYSTEMS } from '../data/setupRoutes';
import { AGENT_GUIDE, RELEASE_PAGE, RELEASE_VERSION, getSetupSteps, isSetupPathComponent } from '../data/setupSteps';
import { DIAGNOSTIC_LEVELS, DIAGNOSTIC_LINKS, DOCTOR, PREFERENCES, type DiagnosticLevel } from '../data/setupDiagnostics';
import { CodeBlock } from './CodeBlock';
import { SetupWalkthrough } from './interactive/SetupWalkthrough';
import './setup-guide.css';
import './setup-tracking.css';
import './setup-settings.css';

interface SetupProcessViewProps {
  os: OperatingSystem;
  onChangeOS: (os: OperatingSystem) => void;
  agent: AgentPlatform;
  onChangeAgent: (agent: AgentPlatform) => void;
  checkedSteps: string[];
  onToggleCheck: (stepId: string) => void;
}

function OutputReference() {
  const [pane, setPane] = useState<'doctor' | 'preferences'>('doctor');
  const [filter, setFilter] = useState<DiagnosticLevel | 'all'>('all');
  const rows = (pane === 'doctor' ? DOCTOR : PREFERENCES).filter(row => filter === 'all' || row.level === filter);

  return (
    <section className="setup-output-reference" aria-labelledby="setup-output-title">
      <h3 id="setup-output-title">Çıktı sözlüğü</h3>
      <div className="setup-toolbar">
        <div className="setup-toolbar" role="group" aria-label="Komut çıktısı">
          <button type="button" className="btn" aria-pressed={pane === 'doctor'} onClick={() => { setPane('doctor'); setFilter('all'); }}>doctor</button>
          <button type="button" className="btn" aria-pressed={pane === 'preferences'} onClick={() => { setPane('preferences'); setFilter('all'); }}>preferences</button>
        </div>
        <label>Göster
          <select value={filter} onChange={event => setFilter(event.target.value as DiagnosticLevel | 'all')}>
            <option value="all">Tüm satırlar</option>
            {Object.entries(DIAGNOSTIC_LEVELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      </div>
      <div className="setup-accordion">
        {rows.map(({ line, meaning, level }) => (
          <details key={line}>
            <summary><span className="setup-level" data-level={level}>{DIAGNOSTIC_LEVELS[level]}</span><code>{line}</code></summary>
            <p>{meaning}</p>
          </details>
        ))}
        {rows.length === 0 && <p role="status">Bu çıktı için seçilen düzeyde bir örnek yok.</p>}
      </div>
      <SourceLinks links={DIAGNOSTIC_LINKS} />
    </section>
  );
}

function SourceLinks({ links }: { links: readonly { label: string; url: string }[] }) {
  return (
    <ul className="setup-source-links">
      {links.map(link => <li key={link.url}><a href={link.url} target="_blank" rel="noreferrer">{link.label}</a></li>)}
    </ul>
  );
}

function AgentInstall({ os, agent }: Pick<SetupProcessViewProps, 'os' | 'agent'>) {
  return (
    <section className="glass-card setup-stage">
      <h2>Avenox rehberiyle ajanına kurdur</h2>
      <ol className="setup-instructions">
        <li>Kasa olarak kullanacağın klasörü dosya yöneticisinde oluştur veya mevcut not klasörünü seç. Klasörün tam yolunu not et. Mevcut notlarının ayrı bir kopyasını sakla.</li>
        <li>{agent === 'codex'
          ? (os === 'linux'
            ? 'Codex CLI’ı kur, hesabına giriş yap ve terminali seçtiğin kasa klasörüne al. Oradan codex çalıştır.'
            : 'ChatGPT masaüstünde Codex’e geç. Yerel proje ekleyip kasa klasörünü seç. Sohbeti yerel çalışma alanında başlat. Klasör seçerken Windows’ta adres satırını, Mac’te ⌘+Shift+G’yi kullanabilirsin.')
          : 'İstemciyi kur ve hesabına giriş yap. Seçtiğin kasa klasörünü yerel çalışma alanı olarak aç. Claude Code’da kasa köküne geçip claude çalıştır.'}</li>
        <li>Aşağıdaki mesajı o yerel oturumun sohbet alanına yapıştır. Ajan hedefi ve Python sürümünü kontrol eder, resmî kararlı paketi geçici bir alana indirir, SHA-256’yı karşılaştırır, kurar ve çıktıları denetler.</li>
        <li>İstenen dosya ve ağ erişiminin doğru kasa ile resmî GitHub sürümüne ait olduğunu incele. Ajanın sonuç mesajında kurulu sürümü, SHA-256 eşleşmesini, kurulum sonucunu ve doctor durumunu ara.</li>
        <li>Klasör ve hook güvenini istemciden kendin incele. Ardından “Durumu oku ve bağla” ve “Tanış ve hatırla” adımlarını tamamla. Ağ veya dosya erişimi kurulumu engellerse manuel yolu seç.</li>
      </ol>
      <CodeBlock data={{
        filename: AGENT_LABELS[agent] + ' · kasa klasöründeki yerel sohbet',
        language: 'metin',
        code: 'Avenox’un resmî rehberini oku: https://avenox.io/beyin.md\nBu yerel çalışma alanına İkinci Beyin’i kur. Mevcut bir kurulum varsa notlarımı koruyarak resmî güncelleme akışını kullan. Kararlı ZIP’i çalıştırmadan önce SHA-256’yı doğrula. İş bitince sürümü ve doctor sonucunu göster. Sonra örnek bir bilgiyi kaydedip ayrı bir yeni oturumda kaynağıyla geri okuyalım.',
      }} />
      <SourceLinks links={[
        { label: 'Avenox’un resmî ajan kurulum rehberi', url: AGENT_GUIDE },
        { label: 'Resmî kararlı sürüm', url: RELEASE_PAGE },
        ...(agent === 'codex' ? [
          { label: 'Codex masaüstü uygulaması', url: 'https://learn.chatgpt.com/docs/app' },
          { label: 'Codex CLI', url: 'https://learn.chatgpt.com/docs/codex/cli' },
        ] : agent === 'claude' ? [
          { label: 'Claude Code kurulumu', url: 'https://code.claude.com/docs/en/setup' },
        ] : [
          { label: 'Antigravity indirmeleri', url: 'https://antigravity.google/download' },
        ]),
      ]} />
    </section>
  );
}

export function SetupProcessView({
  os, onChangeOS, agent, onChangeAgent, checkedSteps, onToggleCheck,
}: SetupProcessViewProps) {
  const [mode, setMode] = useState<'manual' | 'agent'>('manual');
  const [stage, setStage] = useState(0);
  const [vaultName, setVaultName] = useState('Beynim');
  const [pythonFallback, setPythonFallback] = useState(false);
  const cleanName = vaultName.trim() || 'Beynim';
  const validName = isSetupPathComponent(cleanName, os);
  const folder = validName ? cleanName : 'Beynim';
  const steps = getSetupSteps(os, agent, folder, pythonFallback);
  const visibleSteps = mode === 'manual' ? steps : steps.slice(3);
  const active = visibleSteps[stage];
  const checked = visibleSteps.filter(step => checkedSteps.includes(step.id)).length;
  const isDone = active && checkedSteps.includes(active.id);

  function advanceStage(index: number) {
    setStage(index);
    requestAnimationFrame(() => document.getElementById('setup-current-stage-title')?.focus());
  }

  return (
    <div className="animate-in setup-guide">
      <header className="glass-card setup-settings">
        <div className="setup-settings-heading">
          <span className="setup-settings-symbol"><Rocket aria-hidden size={27} /></span>
          <div>
            <h1>İkinci Beyin kurulumu</h1>
            <p>Cihazına uygun yolu seç ve kurulumu ilk hafıza testiyle doğrula.</p>
          </div>
        </div>
        <div className="setup-settings-platforms">
          <fieldset>
            <legend><Laptop aria-hidden size={16} /> İşletim sistemi</legend>
            <div className="setup-settings-options">
              {OPERATING_SYSTEMS.map(id => (
                <button type="button" key={id} aria-pressed={os === id} onClick={() => onChangeOS(id)}>
                  {OPERATING_SYSTEM_LABELS[id]}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend><Bot aria-hidden size={16} /> Yapay zekâ istemcisi</legend>
            <div className="setup-settings-options">
              {AGENT_PLATFORMS.map(id => (
                <button type="button" key={id} aria-pressed={agent === id} onClick={() => onChangeAgent(id)}>
                  {AGENT_LABELS[id]}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <fieldset>
          <legend>Kurulum yöntemi</legend>
          <div className="setup-settings-methods">
            <button type="button" className="setup-settings-method" aria-labelledby="setup-method-manual" aria-describedby="setup-method-manual-help" aria-pressed={mode === 'manual'} onClick={() => { setMode('manual'); setStage(0); }}>
              <Terminal aria-hidden size={18} className="setup-settings-method-icon" />
              <span>
                <strong id="setup-method-manual">Manuel kurulum</strong>
                <span id="setup-method-manual-help" className="setup-settings-details">Komutları terminalde sırayla çalıştır.</span>
              </span>
              <Check aria-hidden size={17} className="setup-settings-check" />
            </button>
            <button type="button" className="setup-settings-method" aria-labelledby="setup-method-agent" aria-describedby="setup-method-agent-help" aria-pressed={mode === 'agent'} onClick={() => { setMode('agent'); setStage(0); }}>
              <Bot aria-hidden size={18} className="setup-settings-method-icon" />
              <span>
                <strong id="setup-method-agent">Ajanla kurulum</strong>
                <span id="setup-method-agent-help" className="setup-settings-details">Kurulum mesajını yerel ajanına ilet.</span>
              </span>
              <Check aria-hidden size={17} className="setup-settings-check" />
            </button>
          </div>
        </fieldset>
        {(mode === 'manual' || os === 'windows') && (
          <div className="setup-settings-fields">
            {mode === 'manual' && (
              <div className="setup-settings-field">
                <label htmlFor="setup-vault-name"><Folder aria-hidden size={16} /> Kasa klasörünün adı</label>
                <input id="setup-vault-name" value={vaultName} onChange={event => setVaultName(event.target.value)} aria-invalid={!validName} aria-describedby="setup-vault-hint" />
                <p id="setup-vault-hint" className="setup-settings-details" data-invalid={!validName || undefined}>
                  {validName ? 'Varsayılan konum kullanıcı ana klasöründür.' : 'Tek bir geçerli klasör adı yaz. Örnekte Beynim kullanılıyor.'}
                </p>
              </div>
            )}
            {os === 'windows' && (
              <div className="setup-settings-field">
                <label htmlFor="setup-python-command"><Terminal aria-hidden size={16} /> Python komutu</label>
                <select id="setup-python-command" value={pythonFallback ? 'python' : 'py'} onChange={event => setPythonFallback(event.target.value === 'python')}>
                  <option value="py">py -3</option>
                  <option value="python">python</option>
                </select>
              </div>
            )}
          </div>
        )}
      </header>

      {mode === 'manual' ? (
        <>
          <p className="setup-release">Bu rehber <strong>V{RELEASE_VERSION}</strong> sürümünü esas alır. İndirmeden önce <a href={RELEASE_PAGE} target="_blank" rel="noreferrer">son kararlı sürümü</a> aç.</p>
          <div className="setup-rehearsal">
            <SetupWalkthrough key={os} os={os} vaultName={folder} pythonFallback={pythonFallback} />
          </div>
        </>
      ) : <AgentInstall os={os} agent={agent} />}

      <section className="setup-tracker" aria-labelledby="setup-tracker-title">
        <div className="setup-tracker-sidebar">
          <div className="setup-tracker-header">
            <h2 id="setup-tracker-title">{mode === 'manual' ? 'Kurulum adımları' : 'Kurulum sonrası kontroller'}</h2>
            <p role="status"><strong>{checked}/{visibleSteps.length}</strong> adım onaylandı</p>
            <progress value={checked} max={visibleSteps.length} aria-label="Kurulum ilerlemesi" />
          </div>
          <nav aria-label="Kurulum adımları">
            <ol className="setup-tracker-steps">
              {visibleSteps.map((step, index) => {
                const completed = checkedSteps.includes(step.id);
                return (
                  <li key={step.id}>
                    <button type="button" aria-current={stage === index ? 'step' : undefined}
                      aria-controls="setup-current-stage" data-completed={completed || undefined} onClick={() => setStage(index)}>
                      <span className="setup-tracker-number" aria-hidden="true">{index + 1}</span>
                      <span>{step.stageLabel}</span>
                      {completed && <CheckCircle2 className="setup-tracker-check" size={17} role="img" aria-label="Onaylandı" />}
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>

        {active && (
          <section key={active.id} id="setup-current-stage" className="glass-card setup-stage setup-tracker-detail animate-in" aria-labelledby="setup-current-stage-title">
            <header className="setup-tracker-detail-header">
              <span className="setup-tracker-position">Adım {stage + 1} / {visibleSteps.length}</span>
              <h2 id="setup-current-stage-title" tabIndex={-1}>{active.title}</h2>
              <p>{active.whyItMatters}</p>
            </header>
            <ol className="setup-instructions">{active.instructions.map(item => <li key={item}>{item}</li>)}</ol>
            {active.commands.map(command => (
              <div className="setup-command" key={command.filename + command.code}>
                <CodeBlock data={command} />
                <details className="setup-expected" open>
                  <summary>{command.language === 'metin' ? 'Beklenen yanıt' : 'Beklenen çıktı örneği'}</summary>
                  <pre><code>{command.expected}</code></pre>
                </details>
              </div>
            ))}
            {active === steps[3] && <OutputReference />}
            <h3>Takılırsan</h3>
            <div className="setup-accordion">
              {active.troubleshooting.map(({ symptom, fix }) => (
                <details key={symptom}>
                  <summary><code>{symptom}</code></summary>
                  <p>{fix}</p>
                </details>
              ))}
            </div>
            {active.links && <SourceLinks links={active.links} />}
            <div className="setup-toolbar setup-stage-actions">
              <button type="button" className={isDone ? 'btn' : 'btn btn-primary'} aria-pressed={isDone} onClick={() => onToggleCheck(active.id)}>
                <CheckCircle2 aria-hidden size={16} /> {isDone ? 'Adım onaylandı' : 'Bu adımı tamamladım'}
              </button>
              <div className="setup-tracker-pagination">
                {stage > 0 && <button type="button" className="btn" onClick={() => advanceStage(stage - 1)}><ArrowRight className="setup-tracker-back" aria-hidden size={16} /> Önceki adım</button>}
                {stage < visibleSteps.length - 1 && <button type="button" className="btn" onClick={() => advanceStage(stage + 1)}>Sonraki adım <ArrowRight aria-hidden size={16} /></button>}
              </div>
            </div>
          </section>
        )}
      </section>
    </div>
  );
}

