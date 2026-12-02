import React, { type ReactNode } from 'react';
import { Canvas, type CanvasProps } from '../atoms/Canvas';
import { Node } from '../internal/parts/Node';
import { NodeLabel } from '../internal/parts/NodeLabel';
import { Edge } from '../internal/parts/Edge';
import { LegendBlock } from '../internal/parts/LegendBlock';
import { type EdgeLabelOffset } from '../atoms/Edge';
import { relationLegendBox, type RelationLegendOption } from '../molecules/LegendBlock';
import { relationEdgeProps, usedRelationKinds, type RelationKind } from '../atoms/relationKind';
import { vvar } from '../tokens/contract';
import { resolveLabelFont } from '../tokens/labelFont';
import type { NodeShape } from '../geometry/shapes';
import { groupVizBoxes } from '../internal/templateBoxes';

export interface TopologyZone {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TopologyNode {
  id: string;
  label: string;
  x: number;
  y: number;
  zone?: string;
  shape?: NodeShape;
  width?: number;
  height?: number;
}

/** 토폴로지 링크가 받는 뜻(KAN-082 .2) — 장비 사이 연결 · 흐르는 데이터 · 호출. */
export type TopologyLinkKind = Extract<RelationKind, 'network' | 'dataFlow' | 'call'>;

export interface TopologyLink {
  from: string;
  to: string;
  /** 링크 위 라벨(대역폭 · 프로토콜 · VPN 등). 선 가운데에 그린다(KAN-082). */
  label?: string;
  /** 라벨을 이만큼 옮긴다(겹칠 때 비키기). */
  labelOffset?: EdgeLabelOffset;
  /** 관계의 뜻(KAN-082). 적으면 선 모양이 종류마다 갈리고, 둘 이상 쓰이면 범례가 붙는다. */
  kind?: TopologyLinkKind;
}

export interface NetworkTopologyProps extends Omit<CanvasProps, 'data' | 'children'> {
  data?: {
    zones: TopologyZone[];
    nodes: TopologyNode[];
    links?: TopologyLink[];
    /** 링크 종류가 둘 이상 쓰이면 붙는 범례의 위치 · 이름 바꾸기. `false` 면 그리지 않는다(KAN-082). */
    legend?: RelationLegendOption | false;
  };
  children?: ReactNode;
}

const ZONE_PAD = 6;

/** Network topology (VT-125) — 존 경계 밴드 + 장비 노드 + 링크. headless(수동 좌표). */
/**
 * @vizType VT-125 Network Topology · A. 엔지니어링/소프트웨어 · dataShape: network · 구조: relational
 * @useWhen 네트워크 세그먼트와 장비 토폴로지를 표현할 때
 * @useWhen 보안 존 경계를 구분할 때
 * @avoidWhen 클라우드 서비스 구성은 Cloud Architecture(VT-115) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function NetworkTopology({
  data,
  viewBox,
  children,
  title = 'Network topology',
  ...canvasProps
}: NetworkTopologyProps) {
  if (children || !data) {
    return (
      <Canvas viewBox={viewBox} title={title} data-bbangto-viz-chart="topology" {...canvasProps}>
        {children}
      </Canvas>
    );
  }

  const nodeW = 100;
  const nodeH = 48;
  const registry = { nodes: data.nodes.map((n) => ({ id: n.id, x: n.x, y: n.y, width: n.width ?? nodeW, height: n.height ?? nodeH })) };

  // 범례 — viewBox 를 받는 그대로 쓰는 템플릿이라 넓히지 않는다. 가린다면 data.legend 로 옮긴다.
  const legend = relationLegendBox(registry.nodes, usedRelationKinds(data.links ?? []), data.legend);

  return (
    <Canvas viewBox={viewBox} title={title} data={registry} data-bbangto-viz-chart="topology" {...canvasProps}>
      {/* 존 경계(대시 밴드) + 라벨 */}
      {data.zones.map((z) => (
        <g key={z.id} data-bbangto-viz-zone data-bbangto-viz-zone-id={z.id}>
          <rect
            x={z.x - ZONE_PAD}
            y={z.y - ZONE_PAD}
            width={z.width + ZONE_PAD * 2}
            height={z.height + ZONE_PAD * 2}
            rx={8}
            data-bbangto-viz-edge
            style={{ fill: 'none', strokeDasharray: '6 4' }}
          />
          <text x={z.x} y={z.y - ZONE_PAD - 4} fontSize={11} fontWeight={700} fontFamily={resolveLabelFont(z.label)} style={{ fill: vvar('boundary', 'labelColor') }}>
            {z.label}
          </text>
        </g>
      ))}
      {/* 링크 */}
      {(data.links ?? []).map((l, i) => (
        <Edge key={`l-${i}`} from={l.from} to={l.to} routing="orthogonal" markerEnd="none" label={l.label} labelOffset={l.labelOffset} {...relationEdgeProps(l.kind)} />
      ))}
      {/* 노드 */}
      {data.nodes.map((n) => (
        <React.Fragment key={n.id}>
          <Node id={n.id} x={n.x} y={n.y} width={n.width ?? nodeW} height={n.height ?? nodeH} shape={n.shape ?? 'rect'} />
          <NodeLabel x={n.x} y={n.y + (n.height ?? nodeH) / 2} width={n.width ?? nodeW} title={n.label} fontSize={12} />
        </React.Fragment>
      ))}
      {legend && <LegendBlock {...legend} />}
    </Canvas>
  );
}

NetworkTopology.displayName = 'NetworkTopology';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
NetworkTopology.vizBoxes = groupVizBoxes(NetworkTopology);
