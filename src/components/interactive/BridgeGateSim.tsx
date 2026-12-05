import React, { useMemo, useState } from 'react';
import { Check, Link2, Link2Off, ShieldAlert, X } from 'lucide-react';
import { SimChip, SimShell } from './sim/SimShell';
import { FlowDiagram, FlowLink, FlowNode } from './sim/FlowDiagram';

type Mode = 'kopru' | 'kapi';

interface Project {
  id: string;
  label: string;
  path: string;
  parent: string;
  /** Why this folder can never be shared, if so. */
  rejected?: string;
}

const PROJECTS: Project[] = [
  { id: 'faturam', label: 'faturam', path: '~/Projeler/faturam', parent: '~/Projeler' },
  { id: 'blog', label: 'kisisel-blog', path: '~/Projeler/kisisel-blog', parent: '~/Projeler' },
  { id: 'musteri', label: 'musteri-x-api', path: '~/Isler/musteri-x-api', parent: '~/Isler' },
  { id: 'sdk', label: 'faturam/vendor/sdk', path: '~/Projeler/faturam/vendor/sdk', parent: '~/Projeler', rejected: 'Bağlı projenin içindeki ayrı git deposu ayrı sayılır ve bir şey almaz.' },
  { id: 'home', label: '~ (ev klasörü)', path: '~', parent: '/', rejected: 'Ev klasörü, üst klasörleri, disk kökü ve kasayı içeren klasör bağlanamaz. Kapı bunları reddeder; Köprü de 3.19.0’dan beri aynı kökleri kabul etmez.' },
];

const ROOT_OPTIONS = [
  { id: '~/Projeler', label: '~/Projeler', ok: true },
  { id: '~/Isler', label: '~/Isler', ok: true },
  { id: '~', label: '~ (ev klasörü)', ok: false },
];

export const BridgeGateSim: React.FC = () => {
  const [mode, setMode] = useState<Mode>('kapi');
  const [roots, setRoots] = useState<string[]>(['~/Projeler']);
  const [bound, setBound] = useState<string[]>(['faturam']);
  const [projectContext, setProjectContext] = useState(false);
  const [boundWithSummary, setBoundWithSummary] = useState<Record<string, boolean>>({ faturam: false });
  const [dialog, setDialog] = useState<Project | null>(null);
  const [selected, setSelected] = useState<string>('faturam');
  const [log, setLog] = useState<string[]>(['$ beyin.py kapi kur', '✓ Claude Code, Codex: köprü kancası ve beyin-bagla skill’i eklendi (Codex’te /hooks onayı gerekli)']);

  const push = (...lines: string[]) => setLog((prev) => [...prev.slice(-7), ...lines]);

  const covered = (p: Project) => {
    if (p.rejected) return false;
    if (mode === 'kopru') return roots.includes(p.parent);
    return bound.includes(p.id);
  };

  const nodes: FlowNode[] = useMemo(
    () => [
      { id: 'vault', label: 'Merkezi Beyin', sub: 'kasa · Markdown', x: 20, y: 104, w: 150, h: 56, tone: 'tip' },
      ...PROJECTS.map((p, i) => ({ id: p.id, label: p.label, sub: p.rejected ? 'paylaşılamaz' : covered(p) ? (mode === 'kapi' ? 'Kapı bağlı' : 'köprü kökünde') : 'bağlı değil', x: 420, y: 6 + i * 52, w: 190, h: 42, tone: p.rejected ? ('danger' as const) : undefined })),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mode, roots, bound],
  );
  const links: FlowLink[] = PROJECTS.map((p) => ({ id: `l-${p.id}`, from: 'vault', to: p.id, dir: 'h', tone: 'tip' }));
  const activeLinks = new Set(PROJECTS.filter(covered).map((p) => `l-${p.id}`));
  const blocked = new Set(PROJECTS.filter((p) => p.rejected).map((p) => `l-${p.id}`));
  const active = new Set(['vault', ...PROJECTS.filter(covered).map((p) => p.id)]);

  const sel = PROJECTS.find((p) => p.id === selected) ?? PROJECTS[0];
  const selCovered = covered(sel);
  const summaryOn = mode === 'kapi' ? Boolean(boundWithSummary[sel.id]) : projectContext;

  const toggleRoot = (id: string, ok: boolean) => {
    if (!ok) {
      push(`$ beyin.py bridge --harness claude --project-root "${id}" --install`, '✗ Hata: ev klasörü proje kökü olarak kabul edilmez. Projeleri tek tek ver.');
      return;
    }
    setRoots((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]));
    push(`$ beyin.py bridge --harness claude --project-root "${id}" --install`, '✓ ~/.claude/settings.json güncellendi (settings.json.bak yedeği alındı)');
  };

  const requestBind = (p: Project) => {
    setSelected(p.id);
    if (p.rejected) {
      push(`$ cd ${p.path} && beyin.py bagla`, `✗ ${p.rejected}`);
      return;
    }
    push(`$ cd ${p.path} && beyin.py bagla`, '… onay penceresi açıldı (terminalden "evet" yazarak bağlanamaz)');
    setDialog(p);
  };

  const confirmBind = (accept: boolean) => {
    if (!dialog) return;
    if (accept) {
      setBound((prev) => Array.from(new Set([...prev, dialog.id])));
      setBoundWithSummary((prev) => ({ ...prev, [dialog.id]: projectContext }));
      push(`✓ Bağlandı: ${dialog.label} (yeni proje kimliği). kapi.json güncellendi; proje klasörüne dosya yazılmadı.`);
    } else {
      push('• Vazgeçildi. Hiçbir şey değişmedi.');
    }
    setDialog(null);
  };

  const unbind = (p: Project) => {
    setBound((prev) => prev.filter((id) => id !== p.id));
    push(`$ cd ${p.path} && beyin.py ayir`, '✓ Otomatik paylaşım durdu. Beyin’e yazılmış kayıtlar yerinde. Daha önce sohbete verilen metin konuşma geçmişinde kalır.');
  };

  return (
    <SimShell
      title="Köprü ve Kapı: projeler merkezi beyne nasıl bağlanır?"
      subtitle="Bir proje seç, bağla veya ayır. Akışlar Beyin’in kendi kapılarından neyin geçtiğini gösterir."
    >
      <div className="sim-select-row" role="group" aria-label="Bağlantı yöntemi">
        <button type="button" className="sim-btn" aria-pressed={mode === 'kapi'} onClick={() => setMode('kapi')}>
          Kapı (klasör klasör, onaylı)
        </button>
        <button type="button" className="sim-btn" aria-pressed={mode === 'kopru'} onClick={() => setMode('kopru')}>
          Köprü (proje kökü, eski yöntem)
        </button>
        <label className="sim-btn" style={{ cursor: 'pointer' }}>
          <input type="checkbox" checked={projectContext} onChange={(e) => setProjectContext(e.target.checked)} style={{ accentColor: 'var(--accent)' }} />
          Proje özeti (<code>--project-context on</code>)
        </label>
      </div>

      {mode === 'kopru' && (
        <div className="sim-select-row" role="group" aria-label="Proje kökleri">
          <span className="sim-label" style={{ width: '100%', marginBottom: 0 }}>--project-root</span>
          {ROOT_OPTIONS.map((r) => (
            <button key={r.id} type="button" className="sim-btn" aria-pressed={roots.includes(r.id)} onClick={() => toggleRoot(r.id, r.ok)}>
              {r.label}
            </button>
          ))}
        </div>
      )}

      <div className="sim-grid sim-grid-2" style={{ alignItems: 'start' }}>
        <div>
          <FlowDiagram
            title="Merkezi beyin ve proje klasörleri"
            width={620}
            height={264}
            nodes={nodes}
            links={links}
            active={active}
            activeLinks={activeLinks}
            blocked={blocked}
            onNodeClick={(id) => id !== 'vault' && setSelected(id)}
          />
          <div className="sim-select-row" style={{ marginTop: 8 }}>
            {PROJECTS.map((p) => (
              <button key={p.id} type="button" className="sim-btn" aria-pressed={selected === p.id} onClick={() => setSelected(p.id)}>
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="sim-panel">
          <h4>{sel.path}</h4>
          {sel.rejected ? (
            <p style={{ color: 'var(--danger)' }}>
              <ShieldAlert size={14} style={{ verticalAlign: '-2px' }} /> {sel.rejected}
            </p>
          ) : (
            <>
              <p>
                Durum:{' '}
                {selCovered ? <SimChip tone="success">{mode === 'kapi' ? 'Kapı bağı var' : 'köprü kapsıyor'}</SimChip> : <SimChip tone="muted">sessiz: Beyin hiçbir şey göndermez</SimChip>}
              </p>
              <table className="academy-table" style={{ fontSize: '0.82rem' }}>
                <tbody>
                  <tr>
                    <td><strong>Beyin → oturum</strong></td>
                    <td>{selCovered ? <>Beyin CLI yolu, kısa kayıt talimatı{mode === 'kapi' ? ', tarihi gelmiş gözden geçirme sayısı' : ''}{summaryOn ? <>, <strong>yalnız bu projenin son oturum özeti</strong></> : ''}</> : '—'}</td>
                  </tr>
                  <tr>
                    <td><strong>Ajan isterse</strong></td>
                    <td>{selCovered ? 'CLI ile arama bütün beyni kapsar, yalnız bu projeyi değil. Gizli notlar çıkmaz.' : '—'}</td>
                  </tr>
                  <tr>
                    <td><strong>Oturum → Beyin</strong></td>
                    <td>{selCovered ? 'Receipt (oturum özeti) ve ajanın kaydettiği notlar' : '—'}</td>
                  </tr>
                  <tr>
                    <td><strong>Proje klasörüne</strong></td>
                    <td>Hiçbir şey. Git deposu temiz kalır.</td>
                  </tr>
                </tbody>
              </table>
              {mode === 'kapi' && (
                <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
                  {bound.includes(sel.id) ? (
                    <button type="button" className="sim-btn" onClick={() => unbind(sel)}>
                      <Link2Off size={15} /> ayir
                    </button>
                  ) : (
                    <button type="button" className="sim-btn sim-btn-main" onClick={() => requestBind(sel)}>
                      <Link2 size={15} /> “hafızamı burada kullan”
                    </button>
                  )}
                </div>
              )}
              {mode === 'kapi' && projectContext && bound.includes(sel.id) && !boundWithSummary[sel.id] && (
                <p style={{ marginTop: 8, fontSize: '0.82rem', color: 'var(--warning)' }}>
                  Bu bağ özet kapalıyken kuruldu. Sonradan açmak bu klasöre özet göndermez: ayırıp yeniden bağla.
                </p>
              )}
            </>
          )}
          {sel.rejected && (
            <button type="button" className="sim-btn" style={{ marginTop: 6 }} onClick={() => requestBind(sel)}>
              Yine de bağlamayı dene
            </button>
          )}
        </div>
      </div>

      <pre className="sim-term" style={{ marginTop: 14 }} aria-label="Komut günlüğü">
        {log.map((l, i) => (
          <div key={i} className={l.startsWith('✗') ? 't-err' : l.startsWith('✓') ? 't-ok' : l.startsWith('$') ? 't-prompt' : 't-dim'}>
            {l}
          </div>
        ))}
      </pre>

      {dialog && (
        <div className="sim-explain sim-fade" role="dialog" aria-modal="false" aria-label="Kapı onay penceresi" style={{ borderColor: 'var(--accent-line)' }}>
          <strong>Beyin · Kapı onayı</strong>
          <ul style={{ margin: '6px 0 10px', paddingLeft: 18, fontSize: '0.88rem' }}>
            <li>Bağlanacak klasör: <code>{dialog.path}</code> (git deposunun kökü)</li>
            <li>Beyin’deki proje adı: <code>{dialog.label}</code></li>
            <li>Oturum alır: Beyin komutu, kayıt talimatı{projectContext ? ', bu bağ altında bırakılan son oturum özeti' : ''}</li>
            <li>Beyin’e yazılır: oturum özetleri ve ajanın kaydettiği notlar</li>
          </ul>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="sim-btn sim-btn-main" onClick={() => confirmBind(true)}>
              <Check size={15} /> Bağla
            </button>
            <button type="button" className="sim-btn" onClick={() => confirmBind(false)}>
              <X size={15} /> Vazgeç
            </button>
          </div>
          <p style={{ margin: '8px 0 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Gerçekte bu, bilgisayarında açılan yerel bir penceredir. Tıklayanın insan olduğunu kanıtlamaz; masaüstünü kontrol edebilen yazılım da kullanabilir.
          </p>
        </div>
      )}
    </SimShell>
  );
};
