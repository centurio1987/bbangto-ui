import React, { type ReactNode } from 'react';
import { Canvas } from '../atoms/Canvas';
import type { CanvasProps } from '../atoms/Canvas';
import { Node } from '../internal/parts/Node';
import { Edge } from '../internal/parts/Edge';
import { NodeLabel } from '../internal/parts/NodeLabel';
import { Tag } from '../internal/parts/Tag';
import { vvar } from '../tokens/contract';
import { pickOnInk, surfacesFor } from '../tokens/onInk';
import type { VisualizationFoundation } from '../tokens/types';
import { useVizFoundation } from '../styleGuide/VisualizationStyleGuideProvider';
import { groupVizBoxes } from '../internal/templateBoxes';

export type ArchiMateLayer = 'business' | 'application' | 'technology';

export type ArchiMateRelKind =
  | 'serving'
  | 'triggering'
  | 'association'
  | 'composition'
  | 'aggregation'
  | 'realization'
  | 'influence'
  | 'access';

export interface ArchiMateElementSpec {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  kind?: string;
  fill?: string;
}

export interface ArchiMateRelationshipSpec {
  id: string;
  from: string;
  to: string;
  kind?: ArchiMateRelKind;
}

export interface ArchiMateDiagramData {
  elements: ArchiMateElementSpec[];
  relationships?: ArchiMateRelationshipSpec[];
}

export interface ArchiMateDiagramProps extends Omit<CanvasProps, 'data' | 'children'> {
  children?: ReactNode;
  data?: ArchiMateDiagramData;
  layer: ArchiMateLayer;
}

// 계층 면 색은 팔레트 키로 고르고 옅게 칠한다. 라벨 글자(edge.stroke)가 면 위에 놓이므로
// 불투명 팔레트면 가이드에 따라 대비가 무너진다 — 35% 면 바탕 위 대비에 가까워진다(KAN-056).
const LAYER_PALETTE: Record<ArchiMateLayer, keyof VisualizationFoundation['palette']> = {
  business:    'p4',
  application: 'p5',
  technology:  'p6',
};
const LAYER_FILL_OPACITY = 0.35;

function relMarkerEnd(kind?: ArchiMateRelKind) {
  switch (kind) {
    case 'composition':  return 'diamond'     as const;
    case 'aggregation':  return 'diamondOpen' as const;
    case 'realization':  return 'triangleOpen'as const;
    default:             return 'arrow'       as const;
  }
}

function relDash(kind?: ArchiMateRelKind): string | undefined {
  return kind === 'influence' || kind === 'access' ? '5 3' : undefined;
}

/**
 * 요소 상자 · 이름 · 꼬리표. 층 면 위 글자색을 고르려고 가이드 foundation 을 읽으므로(훅) 템플릿 본체가 아니라 이 부품이 그린다 —
 * 본체가 훅을 부르지 않아야 끼워 넣은(`as="group"`) 그림의 상자를 `vizBoxes` 가 렌더 밖에서 낼 수 있다(KAN-080).
 */
function ArchiMateElements({ elements, layer }: { elements: ArchiMateElementSpec[]; layer: ArchiMateDiagramProps['layer'] }) {
  const foundation = useVizFoundation();
  const layerFill = vvar('palette', LAYER_PALETTE[layer]);
  // 35% 면은 미리 낸 --bbangto-viz-on-* 로는 맞출 수 없어 그 면으로 글자색을 고른다(KAN-061).
  const layerInk = pickOnInk(
    foundation,
    surfacesFor(foundation, foundation.palette[LAYER_PALETTE[layer]], LAYER_FILL_OPACITY),
  );
  const tagY = (e: ArchiMateElementSpec) => e.y + e.height - 8;
  return (
    <>
      {elements.map((e) => (
        <React.Fragment key={e.id}>
          <Node
            id={e.id}
            x={e.x}
            y={e.y}
            width={e.width}
            height={e.height}
            shape="rect"
            fill={e.fill ?? layerFill}
            // Node 의 style 은 바깥 <g> 에 붙고 fill-opacity 는 도형으로 상속된다. 명시한 fill 은 불투명 그대로
            style={e.fill ? undefined : { fillOpacity: LAYER_FILL_OPACITY }}
            strokeWidth={1.5}
            data-bbangto-viz-archimate-element
          />
          <NodeLabel
            x={e.x}
            y={e.y + e.height / 2 - 6}
            width={e.width}
            title={e.name}
            fontSize={12}
            fill={e.fill ? vvar('edge', 'stroke') : layerInk}
          />
          {e.kind && (
            <Tag x={e.x + e.width / 2} y={tagY(e)} label={e.kind} fill={e.fill ? vvar('edge', 'stroke') : layerInk} />
          )}
        </React.Fragment>
      ))}
    </>
  );
}

/**
 * @vizType VT-120 ArchiMate Layered View · A. 엔지니어링/소프트웨어 · dataShape: relationship, hierarchy · 구조: nested, relational
 * @useWhen 비즈니스·애플리케이션·기술 계층을 통합한 EA 뷰를 표현할 때
 * @useWhen 레이어 밴드로 계층을 구분할 때
 * @avoidWhen 동기·전략·이행 관점은 ArchiMate Viewpoints(VT-121) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function ArchiMateDiagram({
  children,
  data,
  layer,
  viewBox,
  width = '100%',
  height = '100%',
  title = 'ArchiMate Diagram',
  ...props
}: ArchiMateDiagramProps) {
  if (children) {
    return (
      <Canvas data-viz-notation viewBox={viewBox} width={width} height={height} title={title} {...props}>
        {children}
      </Canvas>
    );
  }

  const elements      = data?.elements      ?? [];
  const relationships = data?.relationships ?? [];

  const allNodes = elements.map((e) => ({ id: e.id, x: e.x, y: e.y, width: e.width, height: e.height }));

  const autoViewBox = viewBox ?? (() => {
    if (!allNodes.length) return '0 0 600 300';
    const maxX = Math.max(...allNodes.map((n) => n.x + n.width)) + 20;
    const maxY = Math.max(...allNodes.map((n) => n.y + n.height)) + 20;
    return `0 0 ${maxX} ${maxY}`;
  })();

  return (
    <Canvas
      data-viz-notation
      data={{ nodes: allNodes }}
      viewBox={autoViewBox}
      width={width}
      height={height}
      title={title}
      {...props}
    >
      <g data-bbangto-viz-archimate-layer={layer}>
        <ArchiMateElements elements={elements} layer={layer} />
        {relationships.map((r) => (
          <Edge
            key={r.id}
            from={r.from}
            to={r.to}
            markerEnd={relMarkerEnd(r.kind)}
            strokeDasharray={relDash(r.kind)}
            strokeWidth={1.5}
          />
        ))}
      </g>
    </Canvas>
  );
}

ArchiMateDiagram.displayName = 'ArchiMateDiagram';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
ArchiMateDiagram.vizBoxes = groupVizBoxes(ArchiMateDiagram);

// ──────────────────────────────────────────────────────────────────────
// Layer-specific convenience components
// ──────────────────────────────────────────────────────────────────────

export interface ArchiMateLayerDiagramProps extends Omit<ArchiMateDiagramProps, 'layer'> {}

/**
 * @vizType VT-120 ArchiMate Layered View · A. 엔지니어링/소프트웨어 · dataShape: relationship, hierarchy · 구조: nested, relational
 * @useWhen 비즈니스·애플리케이션·기술 계층을 통합한 EA 뷰를 표현할 때
 * @useWhen 레이어 밴드로 계층을 구분할 때
 * @avoidWhen 동기·전략·이행 관점은 ArchiMate Viewpoints(VT-121) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function ArchiMateBusinessDiagram(props: ArchiMateLayerDiagramProps) {
  return <ArchiMateDiagram layer="business" title={props.title ?? 'ArchiMate Business'} {...props} />;
}
ArchiMateBusinessDiagram.displayName = 'ArchiMateBusinessDiagram';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
ArchiMateBusinessDiagram.vizBoxes = groupVizBoxes(ArchiMateBusinessDiagram);

/**
 * @vizType VT-120 ArchiMate Layered View · A. 엔지니어링/소프트웨어 · dataShape: relationship, hierarchy · 구조: nested, relational
 * @useWhen 비즈니스·애플리케이션·기술 계층을 통합한 EA 뷰를 표현할 때
 * @useWhen 레이어 밴드로 계층을 구분할 때
 * @avoidWhen 동기·전략·이행 관점은 ArchiMate Viewpoints(VT-121) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function ArchiMateApplicationDiagram(props: ArchiMateLayerDiagramProps) {
  return <ArchiMateDiagram layer="application" title={props.title ?? 'ArchiMate Application'} {...props} />;
}
ArchiMateApplicationDiagram.displayName = 'ArchiMateApplicationDiagram';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
ArchiMateApplicationDiagram.vizBoxes = groupVizBoxes(ArchiMateApplicationDiagram);

/**
 * @vizType VT-120 ArchiMate Layered View · A. 엔지니어링/소프트웨어 · dataShape: relationship, hierarchy · 구조: nested, relational
 * @useWhen 비즈니스·애플리케이션·기술 계층을 통합한 EA 뷰를 표현할 때
 * @useWhen 레이어 밴드로 계층을 구분할 때
 * @avoidWhen 동기·전략·이행 관점은 ArchiMate Viewpoints(VT-121) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function ArchiMateTechnologyDiagram(props: ArchiMateLayerDiagramProps) {
  return <ArchiMateDiagram layer="technology" title={props.title ?? 'ArchiMate Technology'} {...props} />;
}
ArchiMateTechnologyDiagram.displayName = 'ArchiMateTechnologyDiagram';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
ArchiMateTechnologyDiagram.vizBoxes = groupVizBoxes(ArchiMateTechnologyDiagram);
