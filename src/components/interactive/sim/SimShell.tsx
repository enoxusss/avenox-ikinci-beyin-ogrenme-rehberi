import React from 'react';
import { ChevronLeft, ChevronRight, FlaskConical, Pause, Play, RotateCcw } from 'lucide-react';
import type { StepPlayer } from '../../../hooks/useStepPlayer';
import './sim.css';

interface SimShellProps {
  title: string;
  subtitle?: string;
  /** Short reminder of what is simulated; shown in the lab badge tooltip and footer. */
  scope?: string;
  player?: StepPlayer;
  stepLabels?: string[];
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

/**
 * Common frame for every teaching simulation: a visible "simulation" label,
 * optional step controls and a footer that states nothing real is changed.
 */
export const SimShell: React.FC<SimShellProps> = ({
  title,
  subtitle,
  scope = 'Örnek verilerle çalışır. Bilgisayarındaki gerçek İkinci Beyin dosyalarına dokunmaz.',
  player,
  stepLabels,
  children,
  footer,
  className,
}) => (
  <section className={`sim ${className ?? ''}`} aria-label={title} data-paused={player ? !player.playing : true}>
    <header className="sim-head">
      <div className="sim-head-text">
        <span className="sim-lab" title={scope}>
          <FlaskConical size={13} aria-hidden="true" /> Simülasyon
        </span>
        <h3 className="sim-title">{title}</h3>
        {subtitle && <p className="sim-subtitle">{subtitle}</p>}
      </div>
      {player && (
        <div className="sim-controls" role="group" aria-label={`${title} kontrolleri`}>
          <button type="button" className="sim-btn" onClick={player.prev} disabled={player.step === 0} aria-label="Önceki adım">
            <ChevronLeft size={16} />
          </button>
          <button type="button" className="sim-btn sim-btn-main" onClick={player.toggle} aria-label={player.playing ? 'Duraklat' : 'Oynat'}>
            {player.playing ? <Pause size={15} /> : <Play size={15} />}
            <span>{player.playing ? 'Duraklat' : player.atEnd ? 'Yeniden oynat' : 'Oynat'}</span>
          </button>
          <button type="button" className="sim-btn" onClick={player.next} disabled={player.atEnd} aria-label="Sonraki adım">
            <ChevronRight size={16} />
          </button>
          <button type="button" className="sim-btn" onClick={player.reset} aria-label="Başa dön">
            <RotateCcw size={15} />
          </button>
        </div>
      )}
    </header>

    {player && (
      <ol className="sim-steps" aria-label="Adımlar">
        {Array.from({ length: player.total }, (_, i) => (
          <li key={i}>
            <button
              type="button"
              className="sim-step"
              data-state={i < player.step ? 'done' : i === player.step ? 'current' : 'todo'}
              aria-current={i === player.step ? 'step' : undefined}
              onClick={() => player.goTo(i)}
            >
              <span className="sim-step-num">{i + 1}</span>
              <span className="sim-step-label">{stepLabels?.[i] ?? `Adım ${i + 1}`}</span>
            </button>
          </li>
        ))}
      </ol>
    )}

    <div className="sim-body" aria-live="polite">
      {children}
    </div>

    <footer className="sim-foot">{footer ?? scope}</footer>
  </section>
);

/** Small visual tag for a state chip inside simulations. */
export const SimChip: React.FC<{ tone?: 'accent' | 'success' | 'warning' | 'danger' | 'muted' | 'tip'; children: React.ReactNode }> = ({
  tone = 'muted',
  children,
}) => <span className={`sim-chip sim-chip-${tone}`}>{children}</span>;
