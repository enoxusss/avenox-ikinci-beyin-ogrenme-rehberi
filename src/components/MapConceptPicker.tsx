import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { KNOWLEDGE_NODES } from '../data/knowledgeMap';
import type { KnowledgeNode } from '../types/academy';

interface MapConceptPickerProps {
  selected: KnowledgeNode;
  onSelect: (id: string) => void;
}

export function MapConceptPicker({ selected, onSelect }: MapConceptPickerProps) {
  const id = useId();
  const pickerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [panel, setPanel] = useState<{ above: boolean; maxHeight: number } | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const lastIndex = KNOWLEDGE_NODES.length - 1;

  useLayoutEffect(() => {
    if (panel) listRef.current?.focus({ preventScroll: true });
  }, [panel]);

  useLayoutEffect(() => {
    const list = listRef.current;
    const option = list?.children[activeIndex];
    if (!(option instanceof HTMLElement) || !list) return;
    const optionTop = option.offsetTop;
    const optionBottom = optionTop + option.offsetHeight;
    if (optionTop < list.scrollTop) list.scrollTop = optionTop;
    if (optionBottom > list.scrollTop + list.clientHeight) list.scrollTop = optionBottom - list.clientHeight;
  }, [panel, activeIndex]);

  useEffect(() => {
    if (!panel) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !pickerRef.current?.contains(event.target)) setPanel(null);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [panel]);

  function openPanel() {
    const rect = triggerRef.current!.getBoundingClientRect();
    const above = rect.top - 16;
    const below = window.innerHeight - rect.bottom - 16;
    const opensAbove = below < 304 && above > below;
    setActiveIndex(KNOWLEDGE_NODES.findIndex((node) => node.id === selected.id));
    setPanel({ above: opensAbove, maxHeight: Math.min(304, Math.max(above, below)) });
  }

  function closePanel() {
    triggerRef.current?.focus({ preventScroll: true });
    setPanel(null);
  }

  function select(index: number) {
    onSelect(KNOWLEDGE_NODES[index].id);
    closePanel();
  }

  function handleListKey(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case 'ArrowDown': setActiveIndex((index) => Math.min(lastIndex, index + 1)); break;
      case 'ArrowUp': setActiveIndex((index) => Math.max(0, index - 1)); break;
      case 'Home': setActiveIndex(0); break;
      case 'End': setActiveIndex(lastIndex); break;
      case 'Enter':
      case ' ': select(activeIndex); break;
      case 'Escape': closePanel(); break;
      case 'Tab': closePanel(); return;
      default: return;
    }
    event.preventDefault();
  }

  return (
    <div className="map-picker" ref={pickerRef}>
      <span id={`${id}-label`}>Kavram seç</span>
      <div className="map-picker-anchor">
        <button
          ref={triggerRef}
          type="button"
          className="map-picker-trigger"
          aria-labelledby={`${id}-label ${id}-value`}
          aria-haspopup="listbox"
          aria-expanded={Boolean(panel)}
          aria-controls={panel ? `${id}-list` : undefined}
          onClick={() => panel ? closePanel() : openPanel()}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault();
              openPanel();
            }
          }}
        >
          <span id={`${id}-value`}>{selected.label}</span>
          <ChevronDown size={15} aria-hidden="true" />
        </button>
        {panel && (
          <div
            ref={listRef}
            className="map-picker-list"
            data-above={panel.above}
            style={{ maxHeight: panel.maxHeight }}
            id={`${id}-list`}
            role="listbox"
            tabIndex={-1}
            aria-labelledby={`${id}-label`}
            aria-activedescendant={`${id}-option-${activeIndex}`}
            onKeyDown={handleListKey}
          >
            {KNOWLEDGE_NODES.map((node, index) => (
              <div key={node.id} id={`${id}-option-${index}`} className="map-picker-option"
                role="option" aria-selected={node.id === selected.id} data-active={index === activeIndex}
                data-category={node.category} onClick={() => select(index)}>
                <span className="map-category-dot" aria-hidden="true" />
                <span>{node.label}</span>
                {node.id === selected.id && <Check size={15} aria-hidden="true" />}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
