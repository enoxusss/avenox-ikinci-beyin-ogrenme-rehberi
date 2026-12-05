import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown } from 'lucide-react';

interface NoteSelectProps {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

export function NoteSelect({ label, options, value, onChange }: NoteSelectProps) {
  if (!CSS.supports('appearance', 'base-select') || !CSS.supports('selector(::picker(select))')) {
    return <FallbackSelect label={label} options={options} value={value} onChange={onChange} />;
  }

  return (
    <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
      {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select>
  );
}

function FallbackSelect({ label, options, value, onChange }: NoteSelectProps) {
  const listId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const typed = useRef({ text: '', at: 0 });
  const [placement, setPlacement] = useState<CSSProperties | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === value));
  const open = placement !== null;

  function positionPopup() {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const margin = 8;
    const gap = 6;
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = window.innerHeight;
    if (rect.bottom < 0 || rect.top > viewportHeight) {
      setPlacement(null);
      return;
    }
    const width = Math.min(Math.max(rect.width, 182), viewportWidth - 2 * margin);
    const below = viewportHeight - rect.bottom - gap - margin;
    const above = rect.top - gap - margin;
    const openAbove = below < 220 && above > below;
    setPlacement({
      left: Math.max(margin, Math.min(rect.left, viewportWidth - width - margin)),
      width,
      maxHeight: Math.min(300, Math.max(0, openAbove ? above : below)),
      ...(openAbove ? { bottom: viewportHeight - rect.top + gap } : { top: rect.bottom + gap }),
    });
  }

  useEffect(() => {
    if (!open) return;
    const dismissOutside = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (buttonRef.current?.contains(event.target) || listRef.current?.contains(event.target)) return;
      setPlacement(null);
    };
    document.addEventListener('pointerdown', dismissOutside, true);
    window.addEventListener('scroll', positionPopup, true);
    window.addEventListener('resize', positionPopup);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside, true);
      window.removeEventListener('scroll', positionPopup, true);
      window.removeEventListener('resize', positionPopup);
    };
  }, [open]);

  useLayoutEffect(() => {
    const list = listRef.current;
    const option = list?.children[activeIndex];
    if (!open || !list || !(option instanceof HTMLElement)) return;
    if (option.offsetTop < list.scrollTop) list.scrollTop = option.offsetTop;
    const bottom = option.offsetTop + option.offsetHeight;
    if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
  }, [activeIndex, open]);

  function showPopup(index = selectedIndex) {
    buttonRef.current?.focus({ preventScroll: true });
    setActiveIndex(index);
    positionPopup();
  }

  function select(index: number) {
    const option = options[index];
    if (option) onChange(option.value);
    setPlacement(null);
    buttonRef.current?.focus({ preventScroll: true });
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        const next = activeIndex + (event.key === 'ArrowDown' ? 1 : -1);
        if (open) setActiveIndex(Math.max(0, Math.min(next, options.length - 1)));
        else showPopup();
        break;
      }
      case 'Home':
      case 'End': {
        const index = event.key === 'Home' ? 0 : options.length - 1;
        if (open) setActiveIndex(index);
        else showPopup(index);
        break;
      }
      case 'Enter':
      case ' ':
        if (open) select(activeIndex);
        else showPopup();
        break;
      case 'Escape':
        if (!open) return;
        setPlacement(null);
        event.stopPropagation();
        break;
      default: {
        if (event.key.length !== 1) return;
        const now = performance.now();
        const char = event.key.toLocaleLowerCase('tr');
        const query = now - typed.current.at < 650 ? typed.current.text + char : char;
        const term = Array.from(query).every((letter) => letter === char) ? char : query;
        typed.current = { text: query, at: now };
        const start = open ? activeIndex : selectedIndex;
        const ordered = [...options.slice(start + 1), ...options.slice(0, start + 1)];
        const match = ordered.find((option) => option.label.toLocaleLowerCase('tr').startsWith(term));
        if (!match) return;
        const index = options.indexOf(match);
        if (open) setActiveIndex(index);
        else showPopup(index);
      }
    }
    event.preventDefault();
  }

  return (
    <>
      <button ref={buttonRef} type="button" className="note-select-trigger" role="combobox"
        aria-label={label} aria-expanded={open} aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? `${listId}-${activeIndex}` : undefined}
        onBlur={() => setPlacement(null)} onKeyDown={navigate}
        onClick={() => open ? setPlacement(null) : showPopup()}>
        <span>{options[selectedIndex]?.label}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      {placement && createPortal(
        <div ref={listRef} id={listId} className="note-select-list" role="listbox" aria-label={label} style={placement}>
          {options.map((option, index) => (
            <div key={option.value} id={`${listId}-${index}`} role="option"
              aria-selected={index === selectedIndex} data-active={index === activeIndex}
              className="note-select-option"
              onPointerDown={(event) => event.preventDefault()}
              onClick={() => select(index)}>
              <span>{option.label}</span>
              {index === selectedIndex && <Check size={16} aria-hidden="true" />}
            </div>
          ))}
        </div>,
        document.body,
      )}
    </>
  );
}
