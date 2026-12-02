import React, { type ReactNode } from 'react';
import { Canvas, type CanvasProps } from '../atoms/Canvas';
import { Node } from '../internal/parts/Node';
import { Edge } from '../internal/parts/Edge';
import { EdgeLabel } from '../internal/parts/EdgeLabel';
import { vvar } from '../tokens/contract';
import { resolveLabelFont } from '../tokens/labelFont';
import { groupVizBoxes } from '../internal/templateBoxes';

export interface LineageNode {
  id: string;
  label: string;
  detail?: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
}

export interface LineageEdge {
  from: string;
  to: string;
  label?: string;
}

export interface DataLineageProps extends Omit<CanvasProps, 'data' | 'children'> {
  data?: { nodes: LineageNode[]; edges?: LineageEdge[] };
  children?: ReactNode;
}

const NODE_W = 130;
const NODE_H = 64;

/** Data lineage (VT-127) — 카드형 노드 + named edge. headless(수동 좌표, 기존 atom 조합). */
/**
 * @vizType VT-127 Data Lineage · A. 엔지니어링/소프트웨어 · dataShape: flow, network · 구조: sequential, relational
 * @useWhen 데이터 계보와 파이프라인 경로를 추적할 때
 * @avoidWhen 위협 모델 데이터 흐름은 Data-Flow(VT-126) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function DataLineage({
  data,
  viewBox,
  children,
  title = 'Data lineage',
  ...canvasProps
}: DataLineageProps) {
  if (children || !data) {
    return (
      <Canvas viewBox={viewBox} title={title} data-bbangto-viz-chart="lineage" {...canvasProps}>
        {children}
      </Canvas>
    );
  }

  const specById = new Map(data.nodes.map((n) => [n.id, n]));
  const centerOf = (id: string) => {
    const n = specById.get(id);
    if (!n) return { x: 0, y: 0 };
    return { x: n.x + (n.width ?? NODE_W) / 2, y: n.y + (n.height ?? NODE_H) / 2 };
  };
  const registry = { nodes: data.nodes.map((n) => ({ id: n.id, x: n.x, y: n.y, width: n.width ?? NODE_W, height: n.height ?? NODE_H })) };

  return (
    <Canvas viewBox={viewBox} title={title} data={registry} data-bbangto-viz-chart="lineage" {...canvasProps}>
      {(data.edges ?? []).map((e, i) => {
        const a = centerOf(e.from);
        const b = centerOf(e.to);
        return (
          <React.Fragment key={`e-${i}`}>
            <Edge from={e.from} to={e.to} routing="orthogonal" markerEnd="arrow" />
            {e.label && <EdgeLabel x={(a.x + b.x) / 2} y={(a.y + b.y) / 2} label={e.label} />}
          </React.Fragment>
        );
      })}
      {data.nodes.map((n) => {
        const w = n.width ?? NODE_W;
        const h = n.height ?? NODE_H;
        return (
          <g key={n.id} data-bbangto-viz-lineage-node data-bbangto-viz-lineage-node-id={n.id}>
            <Node id={n.id} x={n.x} y={n.y} width={w} height={h} shape="rounded" />
            {/* 이름과 설명은 노드 면(shape.fill) 위 글자색. 설명은 크기로 구분하고 흐리게 쓰지 않는다(KAN-061) */}
            <text x={n.x + 10} y={n.y + 22} fontSize={13} fontWeight={700} fontFamily={vvar('typography', 'titleFont')} style={{ fill: vvar('on', 'shape', 'fill') }}>
              {n.label}
            </text>
            {n.detail && (
              <text x={n.x + 10} y={n.y + 40} fontSize={11} fontFamily={resolveLabelFont(n.detail)} style={{ fill: vvar('on', 'shape', 'fill') }}>
                {n.detail}
              </text>
            )}
          </g>
        );
      })}
    </Canvas>
  );
}

DataLineage.displayName = 'DataLineage';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
DataLineage.vizBoxes = groupVizBoxes(DataLineage);
