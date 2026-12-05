import React, { useState } from 'react';
import { useStepPlayer } from '../../hooks/useStepPlayer';
import { SimChip, SimShell } from './sim/SimShell';

type Client = 'claude' | 'codex' | 'antigravity' | 'bridge';

interface Ev {
  id: string;
  label: string;
  when: string;
  does: string;
  support: Record<Client, string | null>;
}

/** Event support read from the installer and hook files of V3.20.0. */
const EVENTS: Ev[] = [
  {
    id: 'start',
    label: 'Oturum başlar',
    when: 'Yeni konuşma açıldığında',
    does: 'Açılış paketi: Core, Kurallar (bütçe payıyla), Last-Session, Threads’deki açık konular, Journal’ın son girişi. Bayat indeks tazelenir.',
    support: { claude: 'SessionStart', codex: 'SessionStart', antigravity: 'SessionStart (konuşma başına bir kez)', bridge: 'SessionStart: yalnız CLI yolu ve kayıt talimatı' },
  },
  {
    id: 'prompt',
    label: 'Her mesaj',
    when: 'Sen mesaj gönderdiğinde, model görmeden önce',
    does: 'Mesaja göre yerel arama. İlgili kayıtlar tur bütçesiyle eklenir (context_mode=turn).',
    support: { claude: 'UserPromptSubmit', codex: 'UserPromptSubmit', antigravity: 'PreInvocation', bridge: null },
  },
  {
    id: 'tool',
    label: 'Dosya düzenlendi',
    when: 'Ajan bir dosya yazdığında',
    does: 'Düzenleme penceresi işareti açılır. Yol veya içerik saklanmaz. Kabuk komutuyla yapılan düzenleme bu olayı tetiklemez.',
    support: { claude: 'PostToolUse (Edit|Write|MultiEdit…)', codex: 'PostToolUse (apply_patch)', antigravity: 'PostToolUse (başarılı yazımlar)', bridge: 'PostToolUse: yalnız işaret' },
  },
  {
    id: 'compact',
    label: 'Sıkıştırma',
    when: 'Bağlam penceresi dolup özetlendiğinde',
    does: 'Checkpoint kartı ve devir korunur. Tekrar önleme sıfırlanır, oturum kendi kartını yeniden görür.',
    support: { claude: 'PreCompact', codex: 'PreCompact', antigravity: 'CHECKPOINT algılanır (V3.19.0)', bridge: 'PreCompact' },
  },
  {
    id: 'stop',
    label: 'Tur biter',
    when: 'Ajan cevabını bitirdiğinde',
    does: 'Not düzenlenip receipt yazılmadıysa bir kez hatırlatır. İptal, hata veya bütçe sınırıyla biten turda zorlamaz.',
    support: { claude: 'Stop', codex: 'Stop', antigravity: 'Stop (fullyIdle)', bridge: 'Stop' },
  },
  {
    id: 'end',
    label: 'Oturum kapanır',
    when: 'Konuşma kapatıldığında',
    does: 'Son kayıtlar kuyruğa alınır. Sonraki açılışta Last-Session bunu taşır.',
    support: { claude: 'SessionEnd', codex: 'SessionEnd', antigravity: null, bridge: 'SessionEnd' },
  },
];

const CLIENTS: Record<Client, string> = { claude: 'Claude Code', codex: 'Codex', antigravity: 'Antigravity', bridge: 'Kasa dışı (köprü/Kapı)' };

export const HookTimelineSim: React.FC = () => {
  const player = useStepPlayer(EVENTS.length, 2400);
  const [client, setClient] = useState<Client>('claude');
  const ev = EVENTS[player.step];
  const sup = ev.support[client];

  return (
    <SimShell
      title="Bir oturumun hook zaman çizelgesi"
      subtitle="Aynı oturumun olaylarını istemciye göre izle. Boş kalan olay, o istemcide o noktada Beyin’in bir şey yapmadığı anlamına gelir."
      player={player}
      stepLabels={EVENTS.map((e) => e.label)}
    >
      <div className="sim-select-row" role="group" aria-label="İstemci">
        {(Object.keys(CLIENTS) as Client[]).map((c) => (
          <button key={c} type="button" className="sim-btn" aria-pressed={client === c} onClick={() => setClient(c)}>{CLIENTS[c]}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${EVENTS.length}, minmax(0, 1fr))`, gap: 6, marginBottom: 14 }} aria-hidden="true">
        {EVENTS.map((e, i) => {
          const has = Boolean(e.support[client]);
          return (
            <div
              key={e.id}
              style={{
                height: 8,
                borderRadius: 999,
                background: !has ? 'var(--surface-3)' : i < player.step ? 'var(--success)' : i === player.step ? 'var(--accent)' : 'var(--accent-line)',
                transform: i === player.step ? 'scaleY(1.5)' : 'none',
                transition: 'transform .25s, background-color .25s',
              }}
            />
          );
        })}
      </div>

      <div className="sim-grid sim-grid-2 sim-fade" key={`${player.step}-${client}`}>
        <div className="sim-panel">
          <h4>{ev.label} · {ev.when}</h4>
          <p>{ev.does}</p>
        </div>
        <div className="sim-panel">
          <h4>{CLIENTS[client]}</h4>
          {sup ? <p><SimChip tone="success">{sup}</SimChip></p> : <p><SimChip tone="muted">Bu noktada Beyin olayı yok</SimChip></p>}
          {client === 'bridge' && ev.id === 'prompt' && <p>Köprü <code>UserPromptSubmit</code>’i hiç iletmez. Kasa dışındaki projede tur başı otomatik arama olmaz; ajan gerekirse CLI ile arar.</p>}
          {client === 'codex' && <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Codex’te yeni tanımlar <code>/hooks</code> ekranında onaylanmadan çalışmaz. Codex Desktop’ta otomatik hook teslimi resmî olarak henüz doğrulanmış sayılmaz.</p>}
          {client === 'antigravity' && <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Antigravity’de <code>PreCompact</code> ve <code>SessionEnd</code> yok. V3.18.0’da kanca kaydı değişti; güncellemeden sonra klasör güveni yeniden istenir.</p>}
        </div>
      </div>
    </SimShell>
  );
};
