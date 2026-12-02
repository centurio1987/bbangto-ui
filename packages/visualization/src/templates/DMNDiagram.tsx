import { type ReactNode } from 'react';
import { Canvas, type CanvasProps } from '../atoms/Canvas';
import { Node } from '../internal/parts/Node';
import { Edge } from '../internal/parts/Edge';
import { NodeLabel } from '../internal/parts/NodeLabel';
import { vvar } from '../tokens/contract';
import { knowledgeSourcePath, bkmPath } from '../geometry/shapes';
import { groupVizBoxes } from '../internal/templateBoxes';

export type DMNNodeKind = 'decision' | 'inputData' | 'knowledgeSource' | 'bkm';
export type DMNRequirementKind = 'information' | 'knowledge' | 'authority';

export interface DMNNodeSpec {
  id: string;
  kind: DMNNodeKind;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fill?: string;
}

export interface DMNRequirementSpec {
  id: string;
  from: string;
  to: string;
  kind?: DMNRequirementKind;
}

export interface DMNDiagramData {
  nodes: DMNNodeSpec[];
  requirements?: DMNRequirementSpec[];
}

export interface DMNDiagramProps extends Omit<CanvasProps, 'data' | 'children'> {
  children?: ReactNode;
  data?: DMNDiagramData;
}

const KIND_FILL: Record<DMNNodeKind, string> = {
  decision: 'p5',
  inputData: 'p6',
  knowledgeSource: 'p4',
  bkm: 'p2',
};

function DMNShape({ spec }: { spec: DMNNodeSpec }) {
  const bbox = { x: spec.x, y: spec.y, width: spec.width, height: spec.height };
  const fill = spec.fill ?? vvar('palette', KIND_FILL[spec.kind]);
  const stroke = vvar('shape', 'stroke');
  const style = { fill, stroke, strokeWidth: 1.5 };

  if (spec.kind === 'decision') {
    return <Node id={spec.id} x={spec.x} y={spec.y} width={spec.width} height={spec.height} shape="rect" fill={fill} />;
  }
  if (spec.kind === 'inputData') {
    return <Node id={spec.id} x={spec.x} y={spec.y} width={spec.width} height={spec.height} shape="stadium" fill={fill} />;
  }
  const d = spec.kind === 'knowledgeSource' ? knowledgeSourcePath(bbox) : bkmPath(bbox);
  return <path data-viz-part="shape" d={d} style={style} />;
}

/** DMN Decision Requirements (VT-124) — decision/inputData/knowledgeSource/bkm + 요구 엣지. headless. */
/**
 * @vizType VT-124 DMN Decision Requirements · A. 엔지니어링/소프트웨어 · dataShape: relationship · 구조: nested, relational
 * @useWhen 비즈니스 룰의 의사결정-입력-지식 요구 관계를 모델링할 때
 * @avoidWhen 절차 흐름은 BPMN Process(VT-122) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function DMNDiagram({
  children,
  data,
  viewBox,
  width = '100%',
  height = '100%',
  title = 'DMN decision requirements',
  ...props
}: DMNDiagramProps) {
  if (children != null || !data) {
    return (
      <Canvas data-viz-notation viewBox={viewBox} width={width} height={height} title={title} data-bbangto-viz-chart="dmn" {...props}>
        {children}
      </Canvas>
    );
  }

  const nodes = data.nodes;
  const requirements = data.requirements ?? [];
  const registry = nodes.map((n) => ({ id: n.id, x: n.x, y: n.y, width: n.width, height: n.height }));

  const autoViewBox = viewBox ?? (() => {
    if (!registry.length) return '0 0 600 300';
    const maxX = Math.max(...registry.map((n) => n.x + n.width)) + 20;
    const maxY = Math.max(...registry.map((n) => n.y + n.height)) + 20;
    return `0 0 ${maxX} ${maxY}`;
  })();

  const edgeProps = (kind?: DMNRequirementKind) => {
    switch (kind) {
      case 'knowledge': return { markerEnd: 'arrow' as const, strokeDasharray: '6 4' };
      case 'authority': return { markerEnd: 'circle' as const, strokeDasharray: '2 3' };
      default:          return { markerEnd: 'arrow' as const, strokeDasharray: undefined };
    }
  };

  return (
    <Canvas
      data-viz-notation
      data={{ nodes: registry }}
      viewBox={autoViewBox}
      width={width}
      height={height}
      title={title}
      data-bbangto-viz-chart="dmn"
      {...props}
    >
      {requirements.map((r) => {
        const e = edgeProps(r.kind);
        return (
          <Edge
            key={r.id}
            id={r.id}
            from={r.from}
            to={r.to}
            markerEnd={e.markerEnd}
            strokeDasharray={e.strokeDasharray}
            strokeWidth={1.5}
            data-bbangto-viz-dmn-requirement-kind={r.kind ?? 'information'}
          />
        );
      })}
      {nodes.map((n) => (
        <g key={n.id} data-bbangto-viz-dmn-node data-bbangto-viz-dmn-node-kind={n.kind} data-bbangto-viz-dmn-node-id={n.id}>
          <DMNShape spec={n} />
          <NodeLabel
            x={n.x}
            y={n.y + n.height / 2}
            width={n.width}
            title={n.label}
            fontSize={11}
            // 면과 같은 팔레트 키의 글자색. fill 을 직접 주면 종전 글자색을 둔다(KAN-061).
            fill={n.fill === undefined ? vvar('on', 'palette', KIND_FILL[n.kind]) : vvar('edge', 'stroke')}
          />
        </g>
      ))}
    </Canvas>
  );
}

DMNDiagram.displayName = 'DMNDiagram';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
DMNDiagram.vizBoxes = groupVizBoxes(DMNDiagram);
