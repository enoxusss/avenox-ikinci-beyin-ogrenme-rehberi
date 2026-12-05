import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useStepPlayer';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  Lightbulb,
  Quote,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  ContentBlock,
  AgentPlatform,
  Lesson,
  Module,
  OperatingSystem,
  VerificationStatus,
} from '../types/academy';
import { AGENT_LABELS, AGENT_PLATFORMS, OPERATING_SYSTEM_LABELS, OPERATING_SYSTEMS } from '../data/setupRoutes';
import { CodeBlock } from './CodeBlock';
import { LESSON_SOURCE_IDS, SOURCES } from '../data/sources';
import { QuizSection } from './QuizSection';
import { GlossaryHintBanner, RichText } from './RichText';
import { ArchitectureDiagram } from './interactive/ArchitectureDiagram';
import { FolderExplorer } from './interactive/FolderExplorer';
import { CodexMemorySimulator } from './interactive/CodexMemorySimulator';
import { ToolDecisionHelper } from './interactive/ToolDecisionHelper';
import { SetupWalkthrough } from './interactive/SetupWalkthrough';
const HookPipelineSim = React.lazy(() => import('./interactive/HookPipelineSim').then((m) => ({ default: m.HookPipelineSim })));
const BridgeGateSim = React.lazy(() => import('./interactive/BridgeGateSim').then((m) => ({ default: m.BridgeGateSim })));
const VeriCekSim = React.lazy(() => import('./interactive/VeriCekSim').then((m) => ({ default: m.VeriCekSim })));
const LearningPipelineSim = React.lazy(() => import('./interactive/LearningPipelineSim').then((m) => ({ default: m.LearningPipelineSim })));
const SessionUndoSim = React.lazy(() => import('./interactive/SessionUndoSim').then((m) => ({ default: m.SessionUndoSim })));
const ContextCompareSim = React.lazy(() => import('./interactive/ContextCompareSim').then((m) => ({ default: m.ContextCompareSim })));
const TokenBudgetSim = React.lazy(() => import('./interactive/TokenBudgetSim').then((m) => ({ default: m.TokenBudgetSim })));
const EncodedCommandLab = React.lazy(() => import('./interactive/EncodedCommandLab').then((m) => ({ default: m.EncodedCommandLab })));
const HookTimelineSim = React.lazy(() => import('./interactive/HookTimelineSim').then((m) => ({ default: m.HookTimelineSim })));
const ReleaseTimeline = React.lazy(() => import('./interactive/ReleaseTimeline').then((m) => ({ default: m.ReleaseTimeline })));
const InstallLab = React.lazy(() => import('./interactive/InstallLab').then((m) => ({ default: m.InstallLab })));
const TroubleshootSim = React.lazy(() => import('./interactive/TroubleshootSim').then((m) => ({ default: m.TroubleshootSim })));
import './lesson-setup.css';

interface LessonRendererProps {
  module: Module;
  lesson: Lesson;
  os: OperatingSystem;
  setupSelection?: {
    agent: AgentPlatform;
    onChangeAgent: (agent: AgentPlatform) => void;
    onChangeOS: (os: OperatingSystem) => void;
  };
  quizKey: string;
  isCompleted: boolean;
  onToggleComplete: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  isLastLessonInModule: boolean;
  savedQuizScore?: { score: number; total: number };
  onCompleteQuiz: (score: number, total: number) => void;
  onOpenGlossary: () => void;
}

const VERIFICATION_META: Record<
  VerificationStatus,
  { label: string; className: string }
> = {
  verified: { label: 'Doğrulanmış Teknik Bilgi', className: 'badge-verified' },
  opinion: { label: 'Yorum / Öneri', className: 'badge-opinion' },
  unverified: { label: 'Ortam Bağımlı / Yerelde Doğrulanmalı', className: 'badge-warning' },
  outdated: { label: 'Eski Yöntem / Arşiv', className: 'badge-danger' },
};

const DeepDiveCard: React.FC<{ data: NonNullable<ContentBlock['deepDive']> }> = ({ data }) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="glass-card"
      style={{
        margin: '1.3rem 0',
        overflow: 'hidden',
        borderColor: 'var(--accent-2-line)',
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          width: '100%',
          textAlign: 'left',
          padding: '15px 18px',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          color: 'var(--text-primary)',
          fontFamily: 'inherit',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Sparkles size={17} style={{ color: 'var(--accent-purple)', flexShrink: 0 }} />
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
              İleri Seviye Derinleşme: {data.title}
            </div>
            {data.subtitle && (
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
                {data.subtitle}
              </div>
            )}
          </div>
        </div>
        <ChevronDown
          size={18}
          style={{
            color: 'var(--text-muted)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.22s ease',
            flexShrink: 0,
          }}
        />
      </button>
      {open && (
        <div
          className="animate-in"
          style={{
            padding: '14px 18px 16px',
            borderTop: '1px solid var(--glass-border)',
          }}
        >
          {data.paragraphs.map((p, idx) => (
            <p key={idx} style={{ margin: '0 0 10px', fontSize: '0.93rem', color: 'var(--text-secondary)' }}>
              <RichText text={p} />
            </p>
          ))}
          {data.code && <CodeBlock data={data.code} />}
        </div>
      )}
    </div>
  );
};

/** Thin bar under the top header that follows how far the lesson has been read. */
const ReadingProgress: React.FC<{ targetRef: React.RefObject<HTMLElement>; lessonId: string }> = ({ targetRef, lessonId }) => {
  const barRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = targetRef.current;
      const bar = barRef.current;
      if (!el || !bar) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
      bar.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [targetRef, lessonId]);
  return (
    <div className="reading-progress" aria-hidden="true">
      <span ref={barRef} />
    </div>
  );
};

/** In-lesson table of contents; highlights the section currently on screen. */
const LessonToc: React.FC<{ items: { id: string; text: string }[] }> = ({ items }) => {
  const [current, setCurrent] = useState(items[0]?.id);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    const nodes = items.map((i) => document.getElementById(i.id)).filter((n): n is HTMLElement => Boolean(n));
    if (!nodes.length || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setCurrent(visible[0].target.id);
      },
      { rootMargin: '-80px 0px -65% 0px' },
    );
    nodes.forEach((n) => obs.observe(n));
    return () => obs.disconnect();
  }, [items]);
  return (
    <nav className="lesson-toc" aria-label="Bu dersin bölümleri">
      <span className="lesson-toc-title">Bu derste</span>
      <ol>
        {items.map((it) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              aria-current={current === it.id ? 'location' : undefined}
              onClick={(e) => {
                const target = document.getElementById(it.id);
                if (!target) return;
                e.preventDefault();
                target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
                setCurrent(it.id);
              }}
            >
              {it.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export const LessonRenderer: React.FC<LessonRendererProps> = ({
  module,
  lesson,
  os,
  setupSelection,
  quizKey,
  isCompleted,
  onToggleComplete,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  isLastLessonInModule,
  savedQuizScore,
  onCompleteQuiz,
  onOpenGlossary,
}) => {
  const articleRef = useRef<HTMLElement>(null);
  const renderWidgetInner = (id: NonNullable<ContentBlock['widgetId']>) => {
    switch (id) {
      case 'architecture-diagram':
        return <ArchitectureDiagram />;
      case 'folder-explorer':
        return <FolderExplorer os={os} />;
      case 'codex-simulator':
        return <CodexMemorySimulator />;
      case 'tool-decision-helper':
        return <ToolDecisionHelper />;
      case 'setup-walkthrough':
        return <SetupWalkthrough os={os} />;
      case 'hook-pipeline':
        return <HookPipelineSim />;
      case 'bridge-gate-sim':
        return <BridgeGateSim />;
      case 'veri-cek-sim':
        return <VeriCekSim />;
      case 'learning-pipeline':
        return <LearningPipelineSim />;
      case 'session-undo-sim':
        return <SessionUndoSim />;
      case 'context-compare':
        return <ContextCompareSim />;
      case 'token-budget':
        return <TokenBudgetSim />;
      case 'encoded-command':
        return <EncodedCommandLab />;
      case 'hook-timeline':
        return <HookTimelineSim />;
      case 'release-timeline':
        return <ReleaseTimeline />;
      case 'install-lab':
        return <InstallLab os={os} />;
      case 'troubleshoot-sim':
        return <TroubleshootSim />;
      default:
        return null;
    }
  };

  const renderWidget = (id: NonNullable<ContentBlock['widgetId']>) => (
    <React.Suspense fallback={<div className="sim-loading" role="status">Simülasyon yükleniyor…</div>}>
      {renderWidgetInner(id)}
    </React.Suspense>
  );

  const renderCallout = (c: NonNullable<ContentBlock['callout']>) => {
    const styles: Record<
      typeof c.variant,
      { bg: string; border: string; color: string; icon: React.ReactNode }
    > = {
      info: {
        bg: 'var(--accent-soft)',
        border: 'var(--accent)',
        color: 'var(--accent)',
        icon: <Info size={18} />,
      },
      warning: {
        bg: 'var(--warning-soft)',
        border: 'var(--warning)',
        color: 'var(--warning)',
        icon: <AlertTriangle size={18} />,
      },
      danger: {
        bg: 'var(--danger-soft)',
        border: 'var(--danger)',
        color: 'var(--danger)',
        icon: <ShieldAlert size={18} />,
      },
      success: {
        bg: 'var(--success-soft)',
        border: 'var(--success)',
        color: 'var(--success)',
        icon: <ShieldCheck size={18} />,
      },
      tip: {
        bg: 'var(--accent-purple-soft)',
        border: 'var(--accent-purple)',
        color: 'var(--accent-purple)',
        icon: <Lightbulb size={18} />,
      },
      quote: {
        bg: 'var(--glass-bg)',
        border: 'var(--accent)',
        color: 'var(--accent)',
        icon: <Quote size={18} />,
      },
    };
    const st = styles[c.variant];

    return (
      <div
        style={{
          margin: '1.35rem 0',
          padding: '15px 18px',
          borderRadius: 15,
          background: st.bg,
          border: `1px solid ${st.border}44`,
          borderLeft: `4px solid ${st.border}`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 8,
            marginBottom: 6,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: st.color }}>
            {st.icon}
            <span>{c.title}</span>
          </div>
          {c.verification && (
            <span className={`badge ${VERIFICATION_META[c.verification].className}`}>
              {VERIFICATION_META[c.verification].label}
            </span>
          )}
        </div>
        <div style={{ fontSize: '0.94rem', color: 'var(--text-primary)', whiteSpace: 'pre-line' }}>
          <RichText text={c.body} />
        </div>
      </div>
    );
  };

  const verMeta = VERIFICATION_META[lesson.verificationSummary];

  const toc = lesson.blocks
    .map((b, index) => ({ b, index }))
    .filter(({ b }) => b.type === 'heading' && b.level !== 3 && b.text)
    .map(({ b, index }) => ({ id: `${lesson.id}-h${index}`, text: (b.text || '').replace(/`/g, '') }));

  return (
    <article key={lesson.id} className="animate-in prose" ref={articleRef}>
      <ReadingProgress targetRef={articleRef} lessonId={lesson.id} />
      <header className="lesson-heading">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          <span className="badge badge-accent">
            Modül {module.number} • {module.category}
          </span>
          <span
            className="badge"
            style={{
              background: 'var(--glass-bg-subtle)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--glass-border)',
            }}
          >
            <Clock size={12} /> ~{lesson.estimatedMinutes} dk okuma
          </span>
          <span
            className="badge"
            style={{
              background: 'var(--glass-bg-subtle)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--glass-border)',
            }}
          >
            Seviye: {lesson.difficulty}
          </span>
          <span className={`badge ${verMeta.className}`}>{verMeta.label}</span>
        </div>

        <h1>{lesson.title}</h1>
        <p>
          <RichText text={lesson.subtitle} enableGlossary={false} />
        </p>

        {setupSelection && (
          <div className="lesson-setup-selection">
            <div role="group" aria-label="Dersin işletim sistemi" className="lesson-setup-options">
              {OPERATING_SYSTEMS.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={os === id}
                  className={os === id ? 'btn btn-primary' : 'btn'}
                  onClick={() => setupSelection.onChangeOS(id)}
                >
                  {OPERATING_SYSTEM_LABELS[id]}
                </button>
              ))}
            </div>
            <div role="group" aria-label="Dersin ajanı" className="lesson-setup-options">
              {AGENT_PLATFORMS.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={setupSelection.agent === id}
                  className={setupSelection.agent === id ? 'btn btn-primary' : 'btn'}
                  onClick={() => setupSelection.onChangeAgent(id)}
                >
                  {AGENT_LABELS[id]}
                </button>
              ))}
            </div>
          </div>
        )}

        {lesson.keyTakeaways.length > 0 && (
          <div
            className="glass-card"
            style={{
              marginTop: 20,
              marginBottom: 14,
              padding: '16px 18px',
              background: 'var(--glass-bg)',
            }}
          >
            <div
              style={{
                fontWeight: 700,
                fontSize: '0.83rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--accent)',
                marginBottom: 8,
              }}
            >
              Bu Derste Ne Öğreneceksin?
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.92rem' }}>
              {lesson.keyTakeaways.map((item, i) => (
                <li key={i} style={{ marginBottom: 5 }}>
                  <RichText text={item} />
                </li>
              ))}
            </ul>
          </div>
        )}

        <GlossaryHintBanner onOpenGlossary={onOpenGlossary} />

        {toc.length >= 2 && <LessonToc items={toc} />}
      </header>

      <div>
        {lesson.blocks.map((block, index) => {
          switch (block.type) {
            case 'heading':
              return block.level === 3 ? (
                <h3 key={index}>
                  <RichText text={block.text || ''} enableGlossary={false} />
                </h3>
              ) : (
                <h2 key={index} id={`${lesson.id}-h${index}`}>
                  <RichText text={block.text || ''} enableGlossary={false} />
                </h2>
              );
            case 'paragraph':
              return (
                <p key={index}>
                  <RichText text={block.text || ''} />
                </p>
              );
            case 'list':
              return block.ordered ? (
                <ol key={index}>
                  {block.items?.map((it, i) => (
                    <li key={i}>
                      {it.label && <strong style={{ color: 'var(--text-primary)' }}>{/[.:?!]$/.test(it.label) ? `${it.label} ` : `${it.label}: `}</strong>}
                      <RichText text={it.text} />
                    </li>
                  ))}
                </ol>
              ) : (
                <ul key={index}>
                  {block.items?.map((it, i) => (
                    <li key={i}>
                      {it.label && <strong style={{ color: 'var(--text-primary)' }}>{/[.:?!]$/.test(it.label) ? `${it.label} ` : `${it.label}: `}</strong>}
                      <RichText text={it.text} />
                    </li>
                  ))}
                </ul>
              );
            case 'callout': {
              const calloutData =
                block.callout ||
                (block.variant && block.title && block.body
                  ? {
                      variant: block.variant,
                      title: block.title,
                      body: block.body,
                      verification: block.verification,
                    }
                  : null);
              return calloutData ? (
                <React.Fragment key={index}>{renderCallout(calloutData)}</React.Fragment>
              ) : null;
            }
            case 'code':
              return block.code ? <CodeBlock key={index} data={block.code} /> : null;
            case 'table': {
              const tableData =
                block.table ||
                (block.headers && block.rows
                  ? { headers: block.headers, rows: block.rows, caption: block.caption }
                  : null);
              return tableData ? (
                <div key={index} className="table-wrap">
                  <table className="academy-table">
                    <thead>
                      <tr>
                        {tableData.headers.map((h, hi) => (
                          <th key={hi}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tableData.rows.map((row, ri) => (
                        <tr key={ri}>
                          {row.map((cell, ci) => (
                            <td key={ci}>
                              {ci === 0 ? (
                                <strong style={{ color: 'var(--text-primary)' }}>
                                  <RichText text={cell} enableGlossary={false} />
                                </strong>
                              ) : (
                                <RichText text={cell} />
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {tableData.caption && (
                    <div
                      style={{
                        padding: '9px 15px',
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                        borderTop: '1px solid var(--glass-border)',
                      }}
                    >
                      {tableData.caption}
                    </div>
                  )}
                </div>
              ) : null;
            }
            case 'deep-dive': {
              const ddData =
                block.deepDive ||
                (block.title && block.paragraphs
                  ? {
                      title: block.title,
                      subtitle: block.subtitle,
                      paragraphs: block.paragraphs,
                      code: block.code,
                    }
                  : null);
              return ddData ? <DeepDiveCard key={index} data={ddData} /> : null;
            }
            case 'widget':
              return block.widgetId ? (
                <React.Fragment key={index}>{renderWidget(block.widgetId)}</React.Fragment>
              ) : null;
            case 'myth-card':
              return block.myth ? (
                <div key={index} className="glass-card" style={{ padding: 18, margin: '1.2rem 0' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 10,
                      flexWrap: 'wrap',
                      marginBottom: 8,
                    }}
                  >
                    <strong style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>
                      İddia: &ldquo;{block.myth.claim}&rdquo;
                    </strong>
                    <span
                      className={`badge ${
                        block.myth.verdict === 'Yanlış'
                          ? 'badge-danger'
                          : block.myth.verdict === 'Doğru'
                          ? 'badge-verified'
                          : 'badge-warning'
                      }`}
                    >
                      Karar: {block.myth.verdict}
                    </span>
                  </div>
                  <p style={{ margin: '0 0 8px', fontSize: '0.93rem', color: 'var(--text-primary)' }}>
                    <strong>Gerçek:</strong> <RichText text={block.myth.reality} />
                  </p>
                  <p style={{ margin: 0, fontSize: '0.87rem', color: 'var(--text-muted)' }}>
                    <strong>Teknik Neden:</strong> <RichText text={block.myth.technicalReason} />
                  </p>
                </div>
              ) : null;
            default:
              return null;
          }
        })}
      </div>

      <details style={{ marginTop: '1.5rem' }}>
        <summary>Bu dersin kaynakları</summary>
        <ul>
          {SOURCES.filter((source) => (lesson.sourceIds ?? LESSON_SOURCE_IDS[lesson.id])?.includes(source.id)).map((source) => (
            <li key={source.id}>
              <a href={source.url} target="_blank" rel="noreferrer">{source.title}</a>
            </li>
          ))}
        </ul>
      </details>

      {isLastLessonInModule && module.quiz.length > 0 && (
        <QuizSection
          key={quizKey}
          moduleId={module.id}
          moduleTitle={module.shortTitle}
          questions={module.quiz}
          savedScore={savedQuizScore}
          onComplete={onCompleteQuiz}
        />
      )}

      {/* Lesson Completion & Prev/Next Bar */}
      <div
        className="glass-card"
        style={{
          marginTop: 40,
          padding: '16px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <button
          type="button"
          className="btn"
          disabled={!hasPrev}
          style={{ opacity: hasPrev ? 1 : 0.45 }}
          onClick={onPrev}
        >
          <ChevronLeft size={16} />
          Önceki Ders
        </button>

        <button
          type="button"
          className={isCompleted ? 'btn' : 'btn btn-primary'}
          style={
            isCompleted
              ? {
                  background: 'var(--success-soft)',
                  borderColor: 'var(--success)',
                  color: 'var(--success)',
                }
              : undefined
          }
          onClick={onToggleComplete}
        >
          <CheckCircle2 size={16} />
          {isCompleted ? 'Tamamlandı Olarak İşaretli' : 'Bu Dersi Tamamlandı İşaretle'}
        </button>

        <button
          type="button"
          className="btn"
          disabled={!hasNext}
          style={{ opacity: hasNext ? 1 : 0.45 }}
          onClick={onNext}
        >
          Sonraki Ders
          <ChevronRight size={16} />
        </button>
      </div>
    </article>
  );
};
