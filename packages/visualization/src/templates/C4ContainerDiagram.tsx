import { type ReactNode } from 'react';
import { Canvas } from '../atoms/Canvas';
import type { CanvasProps } from '../atoms/Canvas';
import { Edge } from '../internal/parts/Edge';
import { LegendBlock } from '../internal/parts/LegendBlock';
import { Boundary } from '../internal/parts/Boundary';
import { PersonNode } from '../internal/parts/PersonNode';
import { ExternalNode } from '../internal/parts/ExternalNode';
import { C4Box } from '../internal/parts/C4Box';
import { DatabaseNode } from '../internal/parts/DatabaseNode';
import { QueueNode } from '../internal/parts/QueueNode';
import { relationLegendBox, type RelationLegendOption } from '../molecules/LegendBlock';
import { relationEdgeProps, usedRelationKinds } from '../atoms/relationKind';
import type { C4PersonSpec, C4ContainerSpec, C4RelationshipSpec, C4BoundarySpec } from './c4Types';
import { c4RelationshipLabel } from './c4Types';
import { groupVizBoxes } from '../internal/templateBoxes';

export type { C4ContainerSpec };

export interface C4ContainerDiagramData {
  systemBoundary?: C4BoundarySpec;
  containers?: C4ContainerSpec[];
  external?: (C4PersonSpec & { external?: boolean })[];
  relationships?: C4RelationshipSpec[];
  /** 관계 종류가 둘 이상 쓰이면 붙는 범례의 위치 · 이름 바꾸기. `false` 면 그리지 않는다(KAN-082). */
  legend?: RelationLegendOption | false;
}

/**
 * C4 컨테이너 하나 — 모양 칸(`shape`)에 따라 C4 상자 · 데이터베이스 · 메시지 큐 부품으로 그린다(KAN-082).
 * C4ContainerDiagram 과 C4DeploymentDiagram 이 같이 쓴다. 템플릿 배럴에는 내지 않는다.
 */
export function C4ContainerNode({ spec: c }: { spec: C4ContainerSpec }) {
  const common = { id: c.id, x: c.x, y: c.y, width: c.width, height: c.height, title: c.name, subtitle: c.technology, fill: c.fill };
  if (c.shape === 'database') return <DatabaseNode {...common} />;
  if (c.shape === 'queue') return <QueueNode {...common} />;
  return <C4Box {...common} level="l2" />;
}

export interface C4ContainerDiagramProps extends Omit<CanvasProps, 'data' | 'children'> {
  children?: ReactNode;
  data?: C4ContainerDiagramData;
}

/**
 * @vizType VT-110 C4 Container · A. 엔지니어링/소프트웨어 · dataShape: relationship · 구조: nested, relational
 * @useWhen 시스템 내부의 배포 단위(앱·DB·서비스)와 기술 스택을 개관할 때
 * @avoidWhen 외부 범위 합의는 C4 Context(VT-109) 사용
 * @avoidWhen 컨테이너 내부 컴포넌트는 C4 Component(VT-111) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function C4ContainerDiagram({
  children,
  data,
  viewBox,
  width = '100%',
  height = '100%',
  title = 'C4 Container Diagram',
  ...props
}: C4ContainerDiagramProps) {
  if (children) {
    return (
      <Canvas viewBox={viewBox} width={width} height={height} title={title} {...props}>
        {children}
      </Canvas>
    );
  }

  const containers = data?.containers ?? [];
  const external = data?.external ?? [];
  const relationships = data?.relationships ?? [];

  const allNodes = [
    ...containers.map((c) => ({ id: c.id, x: c.x, y: c.y, width: c.width, height: c.height })),
    ...external.map((e) => ({ id: e.id, x: e.x, y: e.y, width: e.width, height: e.height })),
  ];

  const legend = relationLegendBox(allNodes, usedRelationKinds(relationships), data?.legend);

  const autoViewBox = viewBox ?? (() => {
    if (!allNodes.length) return '0 0 600 400';
    const maxX = Math.max(...allNodes.map((n) => n.x + n.width), legend ? legend.x + legend.width : 0) + 20;
    const maxY = Math.max(...allNodes.map((n) => n.y + n.height), legend ? legend.y + legend.height : 0) + 30;
    return `0 0 ${maxX} ${maxY}`;
  })();

  return (
    <Canvas
      data={{ nodes: allNodes }}
      viewBox={autoViewBox}
      width={width}
      height={height}
      title={title}
      {...props}
    >
      {data?.systemBoundary && (
        <Boundary
          x={data.systemBoundary.x}
          y={data.systemBoundary.y}
          width={data.systemBoundary.width}
          height={data.systemBoundary.height}
          label={data.systemBoundary.label}
        />
      )}
      {containers.map((c) => (
        <C4ContainerNode key={c.id} spec={c} />
      ))}
      {external.map((e) =>
        e.external ? (
          <ExternalNode key={e.id} id={e.id} x={e.x} y={e.y} width={e.width} height={e.height} title={e.name} />
        ) : (
          <PersonNode key={e.id} id={e.id} x={e.x} y={e.y} width={e.width} height={e.height} title={e.name} />
        ),
      )}
      {relationships.map((r) => (
        <Edge key={r.id} from={r.from} to={r.to} label={c4RelationshipLabel(r)} labelOffset={r.labelOffset} labelFontSize={10} {...relationEdgeProps(r.kind)} />
      ))}
      {legend && <LegendBlock {...legend} />}
    </Canvas>
  );
}

C4ContainerDiagram.displayName = 'C4ContainerDiagram';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
C4ContainerDiagram.vizBoxes = groupVizBoxes(C4ContainerDiagram);
