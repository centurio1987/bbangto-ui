import { compositeOver, parseColor } from '@centurio1987/bbangto-ui-tokens';
import { Canvas, type CanvasProps } from '../atoms/Canvas';
import { Edge } from '../internal/parts/Edge';
import { IsoPrism } from '../internal/parts/IsoPrism';
import { vvar } from '../tokens/contract';
import { pickOnInk, surfacesFor } from '../tokens/onInk';
import type { VisualizationFoundation } from '../tokens/types';
import { useVizFoundation } from '../styleGuide/VisualizationStyleGuideProvider';
import { parseViewBox } from '../geometry/layout';
import {
  type Box3,
  type IsoProjection,
  isoPrismFaces,
  isoConnectorPath,
  floorShadowPolygon,
  isoFloorGrid,
  fitIsoProjection,
  depthSortBoxes,
} from '../geometry/isometric';

/** 바닥 그림자 — 가이드와 무관한 음영 장치(반투명 검정). */
const FLOOR_SHADOW = 0.08;
/** IsoPrism 오른쪽 옆면 음영의 기본값(atoms/IsoPrism.tsx). 장면이 까는 음영 중 가장 짙다. */
const PRISM_RIGHT_SHADE = 0.22;

/**
 * 라벨 글자색. 라벨은 윗면 가운데에 얹히지만 앞 칸의 오른쪽 옆면(검정 22%)과 바닥 그림자(8%)에 걸칠 수 있고,
 * 윗면이 반투명이면 그 음영이 비쳐 보인다. 기본 음영(5%)보다 짙어서 이 장면이 그 면들로 직접 고른다(KAN-061).
 */
function isoLabelInk(f: VisualizationFoundation): string {
  const black = { r: 0, g: 0, b: 0 };
  const [top, ...lightlyShaded] = surfacesFor(f, f.shape.fill);
  const canvas = surfacesFor(f, 'none')[0]!;
  const behind = compositeOver({ ...black, a: PRISM_RIGHT_SHADE }, compositeOver({ ...black, a: FLOOR_SHADOW }, canvas));
  const fill = parseColor(f.shape.fill);
  const topOverShade = fill ? compositeOver(fill, behind) : behind;
  const rightFace = compositeOver({ ...black, a: PRISM_RIGHT_SHADE }, top!);
  return pickOnInk(f, [top!, ...lightlyShaded, topOverShade, rightFace]);
}

export interface IsoCellSpec {
  id: string;
  /** ground 격자 위치(world XY). */
  x: number;
  y: number;
  /** 바닥 높이(기본 0). z>0이면 떠 있는 셀. */
  z?: number;
  /** x/y/z 크기(기본 1). */
  w?: number;
  d?: number;
  h?: number;
  label?: string;
  kind?: string;
}

export interface IsoLinkSpec {
  from: string;
  to: string;
  order?: 'xy' | 'yx';
}

export interface IsometricSceneProps extends Omit<CanvasProps, 'data'> {
  data: { cells: IsoCellSpec[]; links?: IsoLinkSpec[] };
  /** 명시 투영(미지정 시 viewBox+cells로 auto-fit). */
  projection?: IsoProjection;
  angleDeg?: number;
  showFloorGrid?: boolean;
  gridStep?: number;
  /** cast shadow world 변위(기본 0.22). */
  shadowOffset?: number;
  labelFontSize?: number;
}

function cellBox(c: IsoCellSpec): Box3 {
  return { x: c.x, y: c.y, z: c.z ?? 0, w: c.w ?? 1, d: c.d ?? 1, h: c.h ?? 1 };
}

function centroid(pts: { x: number; y: number }[]): { x: number; y: number } {
  const n = pts.length || 1;
  return {
    x: pts.reduce((s, p) => s + p.x, 0) / n,
    y: pts.reduce((s, p) => s + p.y, 0) / n,
  };
}

function polyPath(pts: { x: number; y: number }[]): string {
  return pts.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ') + ' Z';
}

/**
 * True isometric 씬(VT geometry 트랙) — headless. 진짜 30° 투영 위에 프리즘을 depth-sort로
 * 쌓고, 바닥 축을 따라 커넥터를 라우팅하며, floor cast shadow를 얹는다. 페인트는 계약 시트가
 * 공급하므로 임의 스타일 가이드와 합성된다(paint/geometry 직교).
 *
 * 렌더 순서(far→near, 전부 좌표 baking — SVG transform 미사용):
 * grid → shadows → connectors(프리즘 뒤) → depth-sorted prisms → 평면 라벨 오버레이(최상단).
 * 라벨은 씬이 전담하며(IsoPrism엔 미전달) skew 없이 top-면 위에 얹혀 접근성을 지킨다.
 */
export function IsometricScene({
  data,
  viewBox,
  projection,
  angleDeg = 30,
  showFloorGrid = true,
  gridStep = 1,
  shadowOffset = 0.22,
  labelFontSize = 11,
  title = 'Isometric scene',
  ...canvasProps
}: IsometricSceneProps) {
  const vb = parseViewBox(viewBox, [0, 0, 480, 360]);
  const labelInk = isoLabelInk(useVizFoundation());
  const cells = data.cells;
  const boxes = cells.map(cellBox);
  const proj = projection ?? fitIsoProjection(boxes, vb, { angleDeg });

  const items = cells.map((c, i) => ({ id: c.id, cell: c, box: boxes[i] }));
  const byId = new Map(items.map((it) => [it.id, it]));
  const sorted = depthSortBoxes(items);

  // 그리드 extent = 셀 XY 바운드.
  const grid =
    showFloorGrid && cells.length > 0
      ? isoFloorGrid(
          {
            minX: Math.min(...boxes.map((b) => b.x)),
            maxX: Math.max(...boxes.map((b) => b.x + b.w)),
            minY: Math.min(...boxes.map((b) => b.y)),
            maxY: Math.max(...boxes.map((b) => b.y + b.d)),
          },
          gridStep,
          proj,
        )
      : [];

  const gridStroke = vvar('canvas', 'grid');

  return (
    <Canvas viewBox={viewBox} title={title} data-bbangto-viz-pattern="isometric-scene" {...canvasProps}>
      {/* 1. 바닥 그리드(장식) */}
      {grid.map((l, i) => (
        <line
          key={`g${i}`}
          data-bbangto-viz-decoration
          aria-hidden="true"
          pointerEvents="none"
          x1={l.a.x}
          y1={l.a.y}
          x2={l.b.x}
          y2={l.b.y}
          style={{ stroke: gridStroke, strokeWidth: 1, opacity: 0.5 }}
        />
      ))}

      {/* 2. floor cast shadows(장식) */}
      {items.map((it) => (
        <path
          key={`s${it.id}`}
          data-bbangto-viz-iso-shadow
          data-bbangto-viz-cell-id={it.id}
          data-bbangto-viz-decoration
          aria-hidden="true"
          pointerEvents="none"
          d={polyPath(
            floorShadowPolygon(it.box, proj, {
              floorZ: 0,
              offset: { dx: shadowOffset, dy: shadowOffset },
            }),
          )}
          style={{ fill: '#000000', fillOpacity: FLOOR_SHADOW, stroke: 'none' }}
        />
      ))}

      {/* 3. iso 커넥터 — 바닥(z=0) 라우팅, 프리즘보다 먼저(뒤에 깔림) */}
      {(data.links ?? []).map((link, i) => {
        const from = byId.get(link.from);
        const to = byId.get(link.to);
        if (!from || !to) return null;
        const fromC = {
          x: from.box.x + from.box.w / 2,
          y: from.box.y + from.box.d / 2,
          z: 0,
        };
        const toC = { x: to.box.x + to.box.w / 2, y: to.box.y + to.box.d / 2, z: 0 };
        const { points } = isoConnectorPath(fromC, toC, proj, { order: link.order, z: 0 });
        // 원형 Edge(대리 부품)로 그려 가이드의 Edge wrapper 를 거친다(KAN-086). 투영한 첫 점 · 끝 점이 끝점이고 꺾는 점은
        // 경유점이다. 한 축 위 연결은 꺾는 점이 없어 경유점이 비므로 직선(straight)으로 잇게 한다.
        return (
          <Edge
            key={`l${i}`}
            id={`${link.from}-${link.to}`}
            from={points[0]!}
            to={points[points.length - 1]!}
            waypoints={points.slice(1, -1)}
            routing="straight"
            markerEnd="none"
          />
        );
      })}

      {/* 4. depth-sorted 프리즘(라벨 미전달) */}
      {sorted.map((it) => (
        <IsoPrism key={`p${it.id}`} box={it.box} projection={proj} data-bbangto-viz-cell-id={it.id} />
      ))}

      {/* 5. 평면 라벨 오버레이(최상단, skew 없음) */}
      {items.map((it) => {
        if (it.cell.label == null || it.cell.label === '') return null;
        const c = centroid(isoPrismFaces(it.box, proj).top);
        return (
          <text
            key={`t${it.id}`}
            data-bbangto-viz-iso-label
            data-bbangto-viz-cell-id={it.id}
            x={c.x}
            y={c.y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={labelFontSize}
            fontFamily={vvar('typography', 'titleFont')}
            style={{ fill: labelInk }}
          >
            {it.cell.label}
          </text>
        );
      })}
    </Canvas>
  );
}

IsometricScene.displayName = 'IsometricScene';
