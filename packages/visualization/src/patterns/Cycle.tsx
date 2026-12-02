import { type ReactNode } from 'react';
import { Canvas, type CanvasProps } from '../atoms/Canvas';
import { Node } from '../internal/parts/Node';
import { NodeLabel } from '../internal/parts/NodeLabel';
import { Edge } from '../internal/parts/Edge';
import { RingSegment } from '../internal/parts/RingSegment';
import { vvar } from '../tokens/contract';
import { radialPositions, parseViewBox } from '../geometry/layout';

export interface CycleItemSpec {
  label: string;
}

export type CycleMode = 'ring' | 'orbit' | 'spiral' | 'flywheel';

export interface CycleProps extends Omit<CanvasProps, 'data'> {
  data?: { items: readonly CycleItemSpec[]; center?: string };
  mode?: CycleMode;
  children?: ReactNode;
}

const PALETTE_KEYS = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8'] as const;

/**
 * Cycle 패턴 — 순환 프로세스(headless).
 * 레퍼런스: infographic hd_06(원형 노드 체인), hd_02 RADIALS, system minimal_08(원형 phase).
 * ring: 아크 세그먼트가 원을 순환 폐쇄. orbit: 방사 노드 + 마지막→처음 커넥터.
 *
 * @vizType VT-203 Cycle · B. 프로세스·플로우 · dataShape: process · 구조: sequential, cyclic · mode="ring"(기본), mode="orbit"
 * @useWhen 끝이 처음으로 돌아오는 반복 프로세스일 때
 * @useWhen 단계가 순환 관계일 때
 * @avoidWhen 선형 절차는 Process Steps(VT-202) 사용
 * @avoidWhen 가속 선순환 강조는 Flywheel(VT-708) — Cycle mode="flywheel" 사용
 * @vizType VT-405 Radial / Spiral Phase · D. 시간축 · dataShape: process, temporal · 구조: sequential, cyclic · mode="spiral"
 * @useWhen 장기 phase를 나선/원주 위에 배열할 때
 * @useWhen Cycle을 mode="spiral"로 렌더할 때
 * @avoidWhen 단순 순환 링은 Cycle(VT-203) 사용
 * @vizType VT-708 Flywheel · G. 개념 프레임워크 · dataShape: process · 구조: sequential, cyclic · mode="flywheel"
 * @useWhen 축적으로 가속되는 성장 선순환을 설명할 때
 * @useWhen Cycle을 mode="flywheel"로 렌더할 때
 * @avoidWhen 단순 반복 순환은 Cycle(VT-203) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function Cycle({ data, mode = 'ring', children, viewBox, ...canvasProps }: CycleProps) {
  const [vbX, vbY, vbW, vbH] = parseViewBox(viewBox, [0, 0, 420, 420]);
  const cx = vbX + vbW / 2;
  const cy = vbY + vbH / 2;

  return (
    <Canvas viewBox={viewBox} data-bbangto-viz-pattern="cycle" {...canvasProps}>
      {data
        ? mode === 'orbit'
          ? renderOrbit(data, cx, cy, Math.min(vbW, vbH))
          : mode === 'spiral'
            ? renderSpiral(data, cx, cy, Math.min(vbW, vbH))
            : mode === 'flywheel'
              ? renderFlywheel(data, cx, cy, Math.min(vbW, vbH))
              : renderRing(data, cx, cy, Math.min(vbW, vbH))
        : children}
    </Canvas>
  );
}

function renderRing(
  data: { items: readonly CycleItemSpec[]; center?: string },
  cx: number,
  cy: number,
  size: number,
): ReactNode {
  const items = data.items;
  const n = items.length;
  if (!n) return null;
  const rOuter = size * 0.34;
  const rInner = size * 0.22;
  const gapDeg = 4;
  const span = 360 / n;
  const labelR = size * 0.42;
  const labelPositions = radialPositions(n, cx, cy, labelR, -90 + span / 2);

  return (
    <>
      {/* 중앙 허브 — 계약 paint(shape) */}
      <circle data-viz-part="shape" cx={cx} cy={cy} r={rInner - 10} />
      {data.center && (
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={15}
          fontWeight={700}
          fontFamily={vvar('typography', 'titleFont')}
          style={{ fill: vvar('on', 'shape', 'fill') }}
        >
          {data.center}
        </text>
      )}
      {items.map((_item, i) => {
        const start = -90 + span * i + gapDeg / 2;
        const end = -90 + span * (i + 1) - gapDeg / 2;
        return (
          <RingSegment
            key={i}
            cx={cx}
            cy={cy}
            rOuter={rOuter}
            rInner={rInner}
            startAngle={start}
            endAngle={end}
            fill={vvar('palette', PALETTE_KEYS[i % PALETTE_KEYS.length])}
          />
        );
      })}
      {items.map((item, i) => (
        <text
          key={`l${i}`}
          x={labelPositions[i].x}
          y={labelPositions[i].y}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={13}
          fontWeight={700}
          fontFamily={vvar('typography', 'titleFont')}
          style={{ fill: vvar('on', 'canvas', 'bg') }}
        >
          {item.label}
        </text>
      ))}
    </>
  );
}

function renderSpiral(
  data: { items: readonly CycleItemSpec[]; center?: string },
  cx: number,
  cy: number,
  size: number,
): ReactNode {
  const items = data.items;
  const n = items.length;
  if (!n) return null;
  const nodeW = 104;
  const nodeH = 38;
  const rMax = size * 0.4;
  const rMin = size * 0.12;
  const turns = 1.25; // 아르키메데스 나선 회전수
  // 안쪽(첫 단계)→바깥(마지막 단계)으로 반경·각 증가.
  const positions = Array.from({ length: n }, (_, i) => {
    const t = n === 1 ? 0 : i / (n - 1);
    const r = rMin + (rMax - rMin) * t;
    const angleDeg = -90 + turns * 360 * t;
    const rad = (angleDeg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  });

  return (
    <>
      {data.center && (
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={15}
          fontWeight={700}
          fontFamily={vvar('typography', 'titleFont')}
          style={{ fill: vvar('on', 'canvas', 'bg') }}
        >
          {data.center}
        </text>
      )}
      {positions.slice(0, -1).map((p, i) => (
        <Edge key={`e${i}`} from={p} to={positions[i + 1]} routing="curved" markerEnd="arrow" />
      ))}
      {positions.map((p, i) => (
        <g key={i} data-viz-cycle-node>
          <Node id={`cycle-${i}`} x={p.x - nodeW / 2} y={p.y - nodeH / 2} width={nodeW} height={nodeH} shape="stadium" />
          <NodeLabel x={p.x - nodeW / 2} y={p.y} width={nodeW} title={items[i].label} fontSize={12} />
        </g>
      ))}
    </>
  );
}

/** flywheel (VT-708) — 축적 가속 선순환. 중앙 허브 + 방사 노드 + 굵기 증가 곡선(모멘텀). */
function renderFlywheel(
  data: { items: readonly CycleItemSpec[]; center?: string },
  cx: number,
  cy: number,
  size: number,
): ReactNode {
  const items = data.items;
  const n = items.length;
  if (!n) return null;
  const orbitR = size * 0.32;
  const hubR = size * 0.13;
  const nodeW = 104;
  const nodeH = 40;
  const positions = radialPositions(n, cx, cy, orbitR);

  return (
    <>
      {/* 중앙 허브 — 계약 paint(shape) + 모멘텀 라벨 */}
      <circle data-viz-part="shape" cx={cx} cy={cy} r={hubR} style={{ fill: vvar('palette', 'p2') }} />
      {data.center && (
        <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central" fontSize={16} fontWeight={800} fontFamily={vvar('typography', 'titleFont')} style={{ fill: vvar('on', 'palette', 'p2') }}>
          {data.center}
        </text>
      )}
      {/* 가속 곡선: 순환 폐쇄 n개, 굵기 점증 */}
      {positions.map((p, i) => {
        const next = positions[(i + 1) % n];
        const shrink = 0.86;
        return (
          <g key={`fw-${i}`} data-bbangto-viz-flywheel-arrow data-bbangto-viz-flywheel-arrow-index={String(i)}>
            <Edge
              from={{ x: cx + (p.x - cx) * shrink, y: cy + (p.y - cy) * shrink }}
              to={{ x: cx + (next.x - cx) * shrink, y: cy + (next.y - cy) * shrink }}
              routing="curved"
              markerEnd="arrow"
              strokeWidth={2 + i * 0.9}
            />
          </g>
        );
      })}
      {positions.map((p, i) => (
        <g key={i} data-viz-cycle-node>
          <Node id={`cycle-${i}`} x={p.x - nodeW / 2} y={p.y - nodeH / 2} width={nodeW} height={nodeH} shape="stadium" />
          <NodeLabel x={p.x - nodeW / 2} y={p.y} width={nodeW} title={items[i].label} fontSize={12} />
        </g>
      ))}
    </>
  );
}

function renderOrbit(
  data: { items: readonly CycleItemSpec[]; center?: string },
  cx: number,
  cy: number,
  size: number,
): ReactNode {
  const items = data.items;
  const n = items.length;
  if (!n) return null;
  const orbitR = size * 0.34;
  const nodeW = 108;
  const nodeH = 40;
  const positions = radialPositions(n, cx, cy, orbitR);

  return (
    <>
      {data.center && (
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={16}
          fontWeight={700}
          fontFamily={vvar('typography', 'titleFont')}
          style={{ fill: vvar('on', 'canvas', 'bg') }}
        >
          {data.center}
        </text>
      )}
      {positions.map((p, i) => {
        const next = positions[(i + 1) % n];
        // 순환 폐쇄: 마지막→처음 포함 n개의 곡선 커넥터
        const midShrink = 0.82;
        return (
          <Edge
            key={`e${i}`}
            from={{ x: cx + (p.x - cx) * midShrink, y: cy + (p.y - cy) * midShrink }}
            to={{ x: cx + (next.x - cx) * midShrink, y: cy + (next.y - cy) * midShrink }}
            routing="curved"
            markerEnd="arrow"
          />
        );
      })}
      {positions.map((p, i) => (
        <g key={i} data-viz-cycle-node>
          <Node
            id={`cycle-${i}`}
            x={p.x - nodeW / 2}
            y={p.y - nodeH / 2}
            width={nodeW}
            height={nodeH}
            shape="stadium"
          />
          <NodeLabel x={p.x - nodeW / 2} y={p.y} width={nodeW} title={items[i].label} fontSize={12} />
        </g>
      ))}
    </>
  );
}
