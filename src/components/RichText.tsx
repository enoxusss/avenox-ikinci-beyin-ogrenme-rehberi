import React, { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { BookOpen, Check, Copy, Lightbulb, Sparkles, X } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossary';
import { GlossaryTerm } from '../types/academy';

interface RichTextProps {
  text: string;
  enableGlossary?: boolean;
}

// Build a lookup map of lowercase term/alias -> GlossaryTerm
const TERM_MAP = new Map<string, GlossaryTerm>();
const ALL_KEYS: string[] = [];

for (const entry of GLOSSARY_TERMS) {
  const keys = [entry.term, ...(entry.aliases || [])];
  for (const k of keys) {
    const clean = k.trim();
    if (clean.length >= 3) {
      TERM_MAP.set(clean.toLowerCase(), entry);
      ALL_KEYS.push(clean);
    }
  }
}

// Sort longest first so multi-word terms match before shorter substrings
ALL_KEYS.sort((a, b) => b.length - a.length);

function escapeRegex(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const GLOSSARY_REGEX = new RegExp(
  `(?<![\\p{L}\\p{N}_])(${ALL_KEYS.map(escapeRegex).join('|')})(?![\\p{L}\\p{N}_])`,
  'giu'
);

const glossaryEvents = new EventTarget();

const GlossaryInlineTrigger: React.FC<{ label: string; entry: GlossaryTerm }> = ({
  label,
  entry,
}) => {
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const definitionRef = useRef<HTMLParagraphElement>(null);
  const leaveTimer = useRef<number | undefined>(undefined);
  const [mode, setMode] = useState<'hover' | 'pinned' | 'keyboard' | null>(null);
  const [copyStatus, setCopyStatus] = useState('');
  const isOpen = mode !== null;

  const cancelClose = () => window.clearTimeout(leaveTimer.current);

  const close = (restoreFocus = false) => {
    cancelClose();
    setMode(null);
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
  };

  const open = (nextMode: Exclude<typeof mode, null>) => {
    cancelClose();
    glossaryEvents.dispatchEvent(new CustomEvent('open', { detail: id }));
    setCopyStatus('');
    setMode(nextMode);
  };

  const closeOnLeave = () => {
    if (mode !== 'hover') return;
    cancelClose();
    leaveTimer.current = window.setTimeout(() => {
      const selection = document.getSelection();
      if (selection && !selection.isCollapsed && popoverRef.current?.contains(selection.anchorNode)) return;
      close();
    }, 240);
  };

  useEffect(() => cancelClose, []);

  useLayoutEffect(() => {
    if (!isOpen) return;
    const trigger = triggerRef.current;
    const popover = popoverRef.current;
    if (!trigger || !popover) return;
    const viewport = window.visualViewport;

    const placePopover = () => {
      const margin = 12;
      const gap = 8;
      const viewportLeft = viewport?.offsetLeft ?? 0;
      const viewportTop = viewport?.offsetTop ?? 0;
      const viewportWidth = viewport?.width ?? window.innerWidth;
      const viewportHeight = viewport?.height ?? window.innerHeight;
      const viewportRight = viewportLeft + viewportWidth;
      const viewportBottom = viewportTop + viewportHeight;
      const rect = trigger.getBoundingClientRect();
      if (rect.bottom < viewportTop || rect.top > viewportBottom) {
        close();
        return;
      }

      popover.style.maxWidth = `${Math.max(0, viewportWidth - 2 * margin)}px`;
      popover.style.setProperty('--popover-max-height', `${Math.max(0, viewportHeight - 2 * margin)}px`);
      const { offsetWidth: width, offsetHeight: height } = popover;
      const below = viewportBottom - rect.bottom - gap - margin;
      const above = rect.top - viewportTop - gap - margin;
      const placeBelow = below >= height || below >= above;
      const desiredTop = placeBelow ? rect.bottom + gap : rect.top - height - gap;
      const desiredLeft = rect.left + (rect.width - width) / 2;
      popover.style.top = `${Math.max(viewportTop + margin, Math.min(desiredTop, viewportBottom - height - margin))}px`;
      popover.style.left = `${Math.max(viewportLeft + margin, Math.min(desiredLeft, viewportRight - width - margin))}px`;
      popover.dataset.placement = placeBelow ? 'below' : 'above';
    };

    placePopover();
    window.addEventListener('resize', placePopover);
    window.addEventListener('scroll', placePopover, { capture: true, passive: true });
    viewport?.addEventListener('resize', placePopover);
    viewport?.addEventListener('scroll', placePopover);
    return () => {
      window.removeEventListener('resize', placePopover);
      window.removeEventListener('scroll', placePopover, true);
      viewport?.removeEventListener('resize', placePopover);
      viewport?.removeEventListener('scroll', placePopover);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!mode) return;
    const onOtherOpen = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== id) close();
    };
    const onOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node &&
          !triggerRef.current?.contains(event.target) &&
          !popoverRef.current?.contains(event.target)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const hasPopupFocus = popoverRef.current?.contains(document.activeElement);
      close(hasPopupFocus);
    };
    const onFocus = (event: FocusEvent) => {
      if (mode === 'keyboard' && event.target instanceof Node &&
          !popoverRef.current?.contains(event.target) &&
          event.target !== triggerRef.current) close();
    };
    if (mode === 'keyboard') closeRef.current?.focus({ preventScroll: true });
    glossaryEvents.addEventListener('open', onOtherOpen);
    document.addEventListener('pointerdown', onOutsidePointer);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('focusin', onFocus);
    return () => {
      glossaryEvents.removeEventListener('open', onOtherOpen);
      document.removeEventListener('pointerdown', onOutsidePointer);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('focusin', onFocus);
    };
  }, [id, mode]);

  const copyDefinition = async () => {
    try {
      await navigator.clipboard.writeText(entry.plainTurkish);
      setCopyStatus('Tanım kopyalandı');
    } catch {
      const selection = document.getSelection();
      if (!selection || !definitionRef.current) return;
      const range = document.createRange();
      range.selectNodeContents(definitionRef.current);
      selection.removeAllRanges();
      selection.addRange(range);
      setCopyStatus('Tanım seçildi');
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="glossary-term"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={isOpen ? id : undefined}
        onPointerEnter={(event) => {
          cancelClose();
          if (event.pointerType === 'mouse' && !mode && !document.querySelector('.glossary-popover[data-pinned]')) {
            open('hover');
          }
        }}
        onPointerLeave={closeOnLeave}
        onClick={(e) => {
          e.stopPropagation();
          if (mode === 'pinned' || mode === 'keyboard') close();
          else open(e.detail === 0 ? 'keyboard' : 'pinned');
        }}
      >
        {label}
      </button>
      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popoverRef}
            id={id}
            role="dialog"
            aria-labelledby={`${id}-title`}
            className="glossary-popover"
            data-pinned={mode === 'hover' ? undefined : ''}
            onPointerEnter={cancelClose}
            onPointerLeave={closeOnLeave}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="glossary-popover-content">
              <div className="glossary-popover-header">
                <Sparkles size={15} aria-hidden="true" />
                <strong id={`${id}-title`}>{entry.term}</strong>
                <button
                  ref={closeRef}
                  type="button"
                  className="btn btn-icon glossary-popover-close"
                  onClick={() => close(true)}
                  aria-label="Terim açıklamasını kapat"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              </div>
              <p ref={definitionRef} className="glossary-popover-definition">{entry.plainTurkish}</p>
              <div className="glossary-popover-analogy">
                <Lightbulb size={14} aria-hidden="true" />
                <span><strong>Benzetme: </strong>{entry.analogy}</span>
              </div>
              <div className="glossary-popover-footer">
                <span className="badge badge-accent">{entry.category}</span>
                <button type="button" className="btn glossary-copy" onClick={copyDefinition}>
                  {copyStatus ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                  <span aria-live="polite">{copyStatus || 'Tanımı kopyala'}</span>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

function renderWithGlossary(
  segment: string,
  keyPrefix: string,
  seenIds: Set<string>,
  enableGlossary: boolean
): React.ReactNode[] {
  if (!enableGlossary || !segment) return [segment];
  const out: React.ReactNode[] = [];
  let lastIndex = 0;
  GLOSSARY_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = GLOSSARY_REGEX.exec(segment)) !== null) {
    const matchedText = match[0];
    const entry = TERM_MAP.get(matchedText.toLowerCase());
    if (!entry || seenIds.has(entry.id)) {
      continue;
    }
    if (match.index > lastIndex) {
      out.push(segment.slice(lastIndex, match.index));
    }
    seenIds.add(entry.id);
    out.push(
      <GlossaryInlineTrigger
        key={`${keyPrefix}-g-${match.index}`}
        label={matchedText}
        entry={entry}
      />
    );
    lastIndex = match.index + matchedText.length;
  }

  if (lastIndex < segment.length) {
    out.push(segment.slice(lastIndex));
  }
  return out;
}

/**
 * Renders inline markdown (**bold**, *italic*, `code`) cleanly without raw asterisks,
 * and annotates the first occurrence of key technical terms with interactive Turkish tooltips.
 */
export const RichText: React.FC<RichTextProps> = ({ text, enableGlossary = true }) => {
  const nodes = useMemo(() => {
    const seenIds = new Set<string>();
    // Tokenize `code`, **bold**, and *italic*
    const tokenRegex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\n]+\*)/g;
    const parts: React.ReactNode[] = [];
    let last = 0;
    let m: RegExpExecArray | null;
    let idx = 0;

    while ((m = tokenRegex.exec(text)) !== null) {
      if (m.index > last) {
        parts.push(
          ...renderWithGlossary(text.slice(last, m.index), `p${idx++}`, seenIds, enableGlossary)
        );
      }
      const token = m[0];
      if (token.startsWith('`') && token.endsWith('`')) {
        const inner = token.slice(1, -1);
        const entry = enableGlossary ? TERM_MAP.get(inner.toLowerCase()) : undefined;
        if (entry && !seenIds.has(entry.id)) {
          seenIds.add(entry.id);
          parts.push(
            <code key={`c${idx++}`} style={{ cursor: 'help' }}>
              <GlossaryInlineTrigger label={inner} entry={entry} />
            </code>
          );
        } else {
          parts.push(<code key={`c${idx++}`}>{inner}</code>);
        }
      } else if (token.startsWith('**') && token.endsWith('**')) {
        const inner = token.slice(2, -2);
        parts.push(
          <strong key={`b${idx++}`}>
            {renderWithGlossary(inner, `b${idx}`, seenIds, enableGlossary)}
          </strong>
        );
      } else if (token.startsWith('*') && token.endsWith('*')) {
        const inner = token.slice(1, -1);
        parts.push(
          <em key={`i${idx++}`}>
            {renderWithGlossary(inner, `i${idx}`, seenIds, enableGlossary)}
          </em>
        );
      }
      last = m.index + token.length;
    }

    if (last < text.length) {
      parts.push(...renderWithGlossary(text.slice(last), `e${idx++}`, seenIds, enableGlossary));
    }

    return parts;
  }, [text, enableGlossary]);

  return <>{nodes}</>;
};

export const GlossaryHintBanner: React.FC<{ onOpenGlossary: () => void }> = ({
  onOpenGlossary,
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 8,
      padding: '9px 14px',
      borderRadius: 12,
      background: 'var(--glass-bg-subtle)',
      border: '1px solid var(--glass-border)',
      fontSize: '0.82rem',
      color: 'var(--text-muted)',
      marginBottom: 18,
    }}
  >
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
      <BookOpen size={14} style={{ color: 'var(--accent)' }} />
      <span>
        İpucu: Altı noktalı teknik terimlerin üzerine gelerek veya tıklayarak sade Türkçe açıklamasını görebilirsin.
      </span>
    </span>
    <button
      type="button"
      className="btn"
      onClick={onOpenGlossary}
      style={{ padding: '4px 10px', fontSize: '0.76rem' }}
    >
      Tüm Sözlüğü Aç
    </button>
  </div>
);
