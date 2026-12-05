import React from 'react';

export interface FlowNode {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  tone?: 'tip' | 'danger';
}

export interface FlowLink {
  id: string;
  from: string;
  to: string;
  tone?: 'tip';
  /** 'h' joins right edge to left edge, 'v' bottom to top. Default: auto. */
  dir?: 'h' | 'v';
}

interface FlowDiagramProps {
  width: number;
  height: number;
  nodes: FlowNode[];
  links: FlowLink[];
  active?: Set<string>;
  activeLinks?: Set<string>;
  blocked?: Set<string>;
  dimmed?: Set<string>;
  title: string;
  onNodeClick?: (id: string) => void;
  /** Change to restart pulses (e.g. the current step). */
  pulseKey?: string | number;
}

const W = 128;
const H = 46;

function linkPath(a: FlowNode, b: FlowNode, dir?: 'h' | 'v'): string {
  const aw = a.w ?? W, ah = a.h ?? H, bw = b.w ?? W, bh = b.h ?? H;
  const acx = a.x + aw / 2, acy = a.y + ah / 2, bcx = b.x + bw / 2, bcy = b.y + bh / 2;
  const horizontal = dir ? dir === 'h' : Math.abs(bcx - acx) >= Math.abs(bcy - acy);
  if (horizontal) {
    const sx = bcx >= acx ? a.x + aw : a.x;
    const ex = bcx >= acx ? b.x : b.x + bw;
    const mx = (sx + ex) / 2;
    return `M ${sx} ${acy} C ${mx} ${acy}, ${mx} ${bcy}, ${ex} ${bcy}`;
  }
  const sy = bcy >= acy ? a.y + ah : a.y;
  const ey = bcy >= acy ? b.y : b.y + bh;
  const my = (sy + ey) / 2;
  return `M ${acx} ${sy} C ${acx} ${my}, ${bcx} ${my}, ${bcx} ${ey}`;
}

/** SVG node graph with dashed "beams" and a travelling pulse on active links. */
export const FlowDiagram: React.FC<FlowDiagramProps> = ({
  width,
  height,
  nodes,
  links,
  active,
  activeLinks,
  blocked,
  dimmed,
  title,
  onNodeClick,
  pulseKey,
}) => {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  return (
    <div className="flow-scroll" style={{ '--flow-w': width } as React.CSSProperties}>
    <svg className="flow-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={title}>
      {links.map((l) => {
        const a = byId.get(l.from);
        const b = byId.get(l.to);
        if (!a || !b) return null;
        const d = linkPath(a, b, l.dir);
        const isActive = activeLinks?.has(l.id) ?? false;
        return (
          <g key={l.id}>
            <path className="flow-link" d={d} data-active={isActive} data-tone={l.tone} data-blocked={blocked?.has(l.id) ?? false} />
            {isActive && (
              <circle key={`${l.id}-${pulseKey ?? ''}`} className="flow-pulse" r={4} data-tone={l.tone} style={{ offsetPath: `path('${d}')` } as React.CSSProperties} />
            )}
          </g>
        );
      })}
      {nodes.map((n) => {
        const w = n.w ?? W;
        const h = n.h ?? H;
        const clickable = Boolean(onNodeClick);
        return (
          <g
            key={n.id}
            className="flow-node"
            data-active={active?.has(n.id) ?? false}
            data-dim={dimmed?.has(n.id) ?? false}
            data-tone={n.tone}
            transform={`translate(${n.x} ${n.y})`}
            onClick={clickable ? () => onNodeClick?.(n.id) : undefined}
            style={clickable ? { cursor: 'pointer' } : undefined}
          >
            <rect width={w} height={h} rx={10} />
            <text x={w / 2} y={n.sub ? h / 2 - 3 : h / 2 + 4} textAnchor="middle">
              {n.label}
            </text>
            {n.sub && (
              <text className="flow-sub" x={w / 2} y={h / 2 + 12} textAnchor="middle">
                {n.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
    </div>
  );
};
