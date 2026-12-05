import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { ArrowRight, ArrowRightLeft, ClipboardList, Cpu, Database, DoorOpen, Eye, FileCode2, FileText, GitBranch, Layers, MessageSquareCode, Move, Network, RotateCcw, Shield, Sparkles, Terminal, Waypoints, Zap, ZoomIn, ZoomOut } from 'lucide-react';
import { KNOWLEDGE_NODES } from '../data/knowledgeMap';
import type { KnowledgeNode } from '../types/academy';
import { MapConceptPicker } from './MapConceptPicker';
import { RichText } from './RichText';
import './knowledge-map.css';

interface KnowledgeMapViewProps {
  onNavigate: (moduleId: string, lessonId: string) => void;
}

type Category = KnowledgeNode['category'];
type Point = { x: number; y: number };
type Layout = Record<string, Point>;

const CATEGORIES: Record<Category, string> = {
  core: 'Çekirdek mimari',
  storage: 'Depolama ve indeks',
  tool: 'İsteğe bağlı araç',
  agent: 'Ajan ve protokol',
  safety: 'Güvenlik ve sınırlar',
};

const NODE_ICONS = new Map([
  ['markdown', FileText], ['sqlite', Database], ['beyin-py', Cpu], ['agents-md', FileCode2],
  ['codex', Terminal], ['antigravity', Sparkles], ['claude-code', MessageSquareCode], ['sandbox', Shield], ['global-bridge', Waypoints],
  ['obsidian', Eye], ['jev', Zap], ['context-window', Layers], ['receipt-handoff', Network],
  ['git-backup', GitBranch],
  ['agent-skill', ClipboardList], ['yaml-frontmatter', FileCode2],
  ['kapi', DoorOpen], ['veri-cek', ArrowRightLeft],
]);

const NODES_BY_ID = new Map(KNOWLEDGE_NODES.map((node) => [node.id, node]));
const EDGES = Array.from(new Map(KNOWLEDGE_NODES.flatMap((node) => node.connections.flatMap((id) => {
  const to = NODES_BY_ID.get(id);
  return to ? [[[node.id, id].sort().join('/'), { from: node, to }] as const] : [];
}))));

const DESKTOP_LAYOUT: Layout = Object.fromEntries(KNOWLEDGE_NODES.map(({ id, x, y }) => [id, { x, y }]));

const MOBILE_ROWS = [
  ['markdown', 'sqlite'], ['beyin-py', 'agents-md'], ['codex', 'antigravity'],
  ['claude-code', 'agent-skill'], ['sandbox', 'global-bridge'], ['jev', 'context-window'],
  ['obsidian', 'git-backup'], ['yaml-frontmatter', 'receipt-handoff'],
  ['kapi', 'veri-cek'],
];

const MOBILE_LAYOUT: Layout = Object.fromEntries(MOBILE_ROWS.flatMap((row, index) =>
  row.map((id, col) => [id, { x: row.length === 1 ? 192.5 : col === 0 ? 95 : 290, y: 39 + index * 78 }] as const)
));

function getWire(a: Point, b: Point, cardWidth: number) {
  const horizontal = Math.abs(a.x - b.x) > Math.abs(a.y - b.y) * 1.15;
  const direction = Math.sign(horizontal ? b.x - a.x : b.y - a.y) || 1;
  const xOffset = horizontal ? direction * (cardWidth / 2) : 0;
  const yOffset = horizontal ? 0 : direction * 22;
  const start = { x: a.x + xOffset, y: a.y + yOffset };
  const end = { x: b.x - xOffset, y: b.y - yOffset };
  const curve = Math.max(15, Math.min(76, Math.abs(horizontal ? start.x - end.x : start.y - end.y) * 0.48));
  const bx = horizontal ? curve * direction : 0;
  const by = horizontal ? 0 : curve * direction;
  return {
    start,
    end,
    path: `M ${start.x} ${start.y} C ${start.x + bx} ${start.y + by}, ${end.x - bx} ${end.y - by}, ${end.x} ${end.y}`,
  };
}

interface DragState {
  id: string;
  pointerId: number;
  offset: Point;
}

export function KnowledgeMapView({ onNavigate }: KnowledgeMapViewProps) {
  const [selectedId, setSelectedId] = useState('markdown');
  const [category, setCategory] = useState<Category | 'all'>('all');
  const [zoom, setZoom] = useState(1);
  const [mobile, setMobile] = useState(false);
  const [moved, setMoved] = useState<Layout>({});
  const [dragging, setDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const lastMobile = useRef(false);
  const drag = useRef<DragState | null>(null);
  const frame = useRef(0);

  const selected = NODES_BY_ID.get(selectedId) ?? KNOWLEDGE_NODES[0];
  const linked = new Set(EDGES.flatMap(([, { from, to }]) =>
    from.id === selected.id ? [to.id] : to.id === selected.id ? [from.id] : []));
  const positions = { ...(mobile ? MOBILE_LAYOUT : DESKTOP_LAYOUT), ...moved };
  const width = mobile ? 385 : 960;
  const height = mobile ? MOBILE_ROWS.length * 78 + 3 : 469;
  const cardWidth = mobile ? 172 : 173;
  const viewWidth = width / zoom;
  const viewHeight = height / zoom;
  const selectedPosition = positions[selected.id];
  const viewX = Math.min(width - viewWidth, Math.max(0, selectedPosition.x - viewWidth / 2));
  const viewY = Math.min(height - viewHeight, Math.max(0, selectedPosition.y - viewHeight / 2));

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const observer = new ResizeObserver(([entry]) => {
      const isMobile = entry.contentRect.width < 660;
      if (lastMobile.current === isMobile) return;
      lastMobile.current = isMobile;
      setMobile(isMobile);
      setMoved({});
      setZoom(1);
    });
    observer.observe(svg);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  function changeCategory(next: Category | 'all') {
    setCategory(next);
    if (next !== 'all' && selected.category !== next) {
      setSelectedId(KNOWLEDGE_NODES.find((node) => node.category === next)!.id);
    }
  }

  function selectNode(id: string) {
    const node = NODES_BY_ID.get(id);
    if (!node) return;
    if (category !== 'all' && category !== node.category) setCategory('all');
    setSelectedId(id);
  }

  function getPoint(event: PointerEvent) {
    const matrix = svgRef.current?.getScreenCTM();
    return matrix ? new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse()) : null;
  }

  function startDrag(event: PointerEvent<HTMLButtonElement>, id: string) {
    if (event.pointerType === 'touch' || event.button !== 0 || zoom !== 1 || drag.current) return;
    const point = getPoint(event);
    if (!point) return;
    const position = positions[id];
    drag.current = {
      id,
      pointerId: event.pointerId,
      offset: { x: point.x - position.x, y: point.y - position.y },
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    selectNode(id);
  }

  function updateDrag(event: PointerEvent<SVGSVGElement>) {
    const current = drag.current;
    if (!current || event.pointerId !== current.pointerId) return;
    const point = getPoint(event);
    if (!point) return;
    const x = Math.max(cardWidth / 2 + 8, Math.min(width - cardWidth / 2 - 8, point.x - current.offset.x));
    const y = Math.max(28, Math.min(height - 28, point.y - current.offset.y));
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => setMoved((previous) => ({ ...previous, [current.id]: { x, y } })));
  }

  function finishDrag(event: PointerEvent<SVGSVGElement>) {
    if (event.pointerId !== drag.current?.pointerId) return;
    drag.current = null;
    setDragging(false);
  }

  function resetLayout() {
    cancelAnimationFrame(frame.current);
    setMoved({});
    setZoom(1);
    setCategory('all');
  }

  const SelectedIcon = NODE_ICONS.get(selected.id) ?? Network;

  return (
    <section className="knowledge-map animate-in">
      <header className="knowledge-map-heading">
        <div>
          <h1>Kavram Haritası</h1>
          <p>İkinci Beyin’in parçalarını ve aralarındaki bağlantıları keşfet.</p>
        </div>
      </header>

      <div className="map-board">
        <div className="map-toolbar">
          <div className="map-filters" role="group" aria-label="Kategori filtresi">
            <button type="button" className="map-filter" aria-pressed={category === 'all'} onClick={() => changeCategory('all')}>Tümü</button>
            {(Object.keys(CATEGORIES) as Category[]).map((id) => (
              <button key={id} type="button" className="map-filter" data-category={id} aria-pressed={category === id}
                onClick={() => changeCategory(category === id ? 'all' : id)}>
                <span className="map-category-dot" aria-hidden="true" />
                {CATEGORIES[id]}
              </button>
            ))}
          </div>
          <div className="map-viewport-tools" role="group" aria-label="Pano araçları">
            <button type="button" className="map-tool" aria-label="Uzaklaştır" title="Uzaklaştır" disabled={zoom <= 1}
              onClick={() => setZoom((value) => Math.max(1, +(value - 0.15).toFixed(2)))}><ZoomOut size={17} /></button>
            <output aria-label="Yakınlaştırma oranı">{Math.round(zoom * 100)}%</output>
            <button type="button" className="map-tool" aria-label="Yakınlaştır" title="Yakınlaştır" disabled={zoom >= 1.45}
              onClick={() => setZoom((value) => Math.min(1.45, +(value + 0.15).toFixed(2)))}><ZoomIn size={17} /></button>
            <button type="button" className="map-tool map-reset" aria-label="Düzeni sıfırla" title="Düzeni sıfırla" onClick={resetLayout}>
              <RotateCcw size={16} />
            </button>
          </div>
        </div>
        <div className="map-canvas">
          <svg className="map-svg" ref={svgRef} aria-label="Kavram panosu" data-dragging={dragging}
            style={{ '--map-ratio': `${width} / ${height}` } as CSSProperties}
            viewBox={`${viewX} ${viewY} ${viewWidth} ${viewHeight}`}
            onPointerMove={updateDrag} onPointerUp={finishDrag} onPointerCancel={finishDrag} onLostPointerCapture={finishDrag}>
            <g aria-hidden="true">
              {EDGES.map(([key, { from, to }]) => {
                const participates = category === 'all' || from.category === category || to.category === category;
                const active = from.id === selected.id || to.id === selected.id;
                const reverse = to.id === selected.id;
                const wire = getWire(positions[reverse ? to.id : from.id], positions[reverse ? from.id : to.id], cardWidth);
                return (
                  <g key={key} className="map-wire" data-active={active} data-dimmed={!participates}
                    data-category={selected.category}>
                    <path className="map-wire-bed" d={wire.path} />
                    <path className="map-wire-line" d={wire.path} />
                    {active && !dragging && <path key={selected.id} className="map-wire-signal" pathLength="100" d={wire.path} />}
                  </g>
                );
              })}
            </g>
            {KNOWLEDGE_NODES.map((node) => {
              const point = positions[node.id];
              const NodeIcon = NODE_ICONS.get(node.id) ?? Network;
              const dimmed = category !== 'all' && node.category !== category && !linked.has(node.id);
              return (
                <foreignObject key={node.id} x={point.x - cardWidth / 2} y={point.y - 22} width={cardWidth} height="44">
                  <button type="button" className="map-node" data-category={node.category} data-dimmed={dimmed}
                    data-linked={linked.has(node.id)} aria-pressed={node.id === selected.id}
                    onPointerDown={(event) => startDrag(event, node.id)} onClick={() => selectNode(node.id)}
                    onKeyDown={(event) => {
                      if (event.key !== 'Enter' && event.key !== ' ') return;
                      event.preventDefault();
                      selectNode(node.id);
                    }}>
                    <span className="map-node-icon" aria-hidden="true"><NodeIcon size={16} strokeWidth={1.8} /></span>
                    <span>{node.label}</span>
                  </button>
                </foreignObject>
              );
            })}
            <g aria-hidden="true" className="map-contacts">
              {EDGES.filter(([, { from, to }]) => from.id === selected.id || to.id === selected.id)
                .map(([key, { from, to }]) => {
                  const { start, end } = getWire(positions[from.id], positions[to.id], cardWidth);
                  return <g key={key} data-category={selected.category}><circle cx={start.x} cy={start.y} r="2.7" /><circle cx={end.x} cy={end.y} r="2.7" /></g>;
                })}
            </g>
          </svg>
        </div>
        <div className="map-footer">
          <div className="map-count">{KNOWLEDGE_NODES.length} kavram<span aria-hidden="true"> · </span>{EDGES.length} bağlantı</div>
          <div className="map-hint"><Move size={13} aria-hidden="true" /> Düğümleri %100 görünümde sürükle</div>
          <MapConceptPicker selected={selected} onSelect={selectNode} />
        </div>
      </div>

      <article className="map-detail" data-category={selected.category} key={selected.id}>
        <div className="map-detail-heading">
          <div className="map-detail-label">
            <span className="map-node-icon" aria-hidden="true"><SelectedIcon size={19} /></span>
            <div><span className="map-detail-category">{CATEGORIES[selected.category]}</span><h2>{selected.label}</h2></div>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => onNavigate(selected.relatedModuleId, selected.relatedLessonId)}>
            İlgili derse git <ArrowRight size={15} />
          </button>
        </div>
        <p className="map-detail-summary"><RichText text={selected.shortDesc} /></p>
        <p className="map-detail-description"><RichText text={selected.deepDesc} /></p>
        <div className="map-related">
          <span>Doğrudan bağlı</span>
          {Array.from(linked, (id) => {
            const node = NODES_BY_ID.get(id)!;
            return <button key={id} type="button" className="map-filter" data-category={node.category} onClick={() => selectNode(id)}><span className="map-category-dot" aria-hidden="true" />{node.label}</button>;
          })}
        </div>
      </article>
    </section>
  );
}

