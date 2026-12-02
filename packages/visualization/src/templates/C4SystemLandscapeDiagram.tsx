import { type ReactNode } from 'react';
import { Canvas, type CanvasProps } from '../atoms/Canvas';
import { Edge } from '../internal/parts/Edge';
import { LegendBlock } from '../internal/parts/LegendBlock';
import { EdgeLabel } from '../internal/parts/EdgeLabel';
import { Boundary } from '../internal/parts/Boundary';
import { C4Box } from '../internal/parts/C4Box';
import { PersonNode } from '../internal/parts/PersonNode';
import { ExternalNode } from '../internal/parts/ExternalNode';
import { relationLegendBox, type RelationLegendOption } from '../molecules/LegendBlock';
import { relationEdgeProps, usedRelationKinds } from '../atoms/relationKind';
import type { C4SystemSpec, C4PersonSpec, C4RelationshipSpec, C4BoundarySpec } from './c4Types';
import { c4RelationshipLabel } from './c4Types';
import { groupVizBoxes } from '../internal/templateBoxes';

export interface C4SystemLandscapeDiagramData {
  systems: C4SystemSpec[];
  people?: C4PersonSpec[];
  boundaries?: C4BoundarySpec[];
  relationships: C4RelationshipSpec[];
  /** 관계 종류가 둘 이상 쓰이면 붙는 범례의 위치 · 이름 바꾸기. `false` 면 그리지 않는다(KAN-082). */
  legend?: RelationLegendOption | false;
}

export interface C4SystemLandscapeDiagramProps extends Omit<CanvasProps, 'data' | 'children'> {
  data?: C4SystemLandscapeDiagramData;
  children?: ReactNode;
}

/** C4 System Landscape (VT-114) — 다중 시스템 전경도 + 경계 + 관계. headless(수동 좌표). */
/**
 * @vizType VT-114 C4 System Landscape · A. 엔지니어링/소프트웨어 · dataShape: relationship, network · 구조: nested, relational
 * @useWhen 여러 시스템의 전사 전경을 지도로 표현할 때
 * @avoidWhen 단일 시스템 범위는 C4 Context(VT-109) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function C4SystemLandscapeDiagram({
  data,
  viewBox,
  children,
  title = 'C4 system landscape',
  ...canvasProps
}: C4SystemLandscapeDiagramProps) {
  if (children || !data) {
    return (
      <Canvas viewBox={viewBox} title={title} data-bbangto-viz-chart="c4-landscape" {...canvasProps}>
        {children}
      </Canvas>
    );
  }

  const { systems, people = [], boundaries = [], relationships } = data;
  const registry = {
    nodes: [
      ...systems.map((s) => ({ id: s.id, x: s.x, y: s.y, width: s.width, height: s.height })),
      ...people.map((p) => ({ id: p.id, x: p.x, y: p.y, width: p.width, height: p.height })),
    ],
  };

  // 범례 — viewBox 를 받는 그대로 쓰는 템플릿이라 넓히지 않는다. 가린다면 data.legend 로 옮긴다.
  const legend = relationLegendBox(registry.nodes, usedRelationKinds(relationships), data.legend);

  return (
    <Canvas viewBox={viewBox} title={title} data={registry} data-bbangto-viz-chart="c4-landscape" {...canvasProps}>
      {boundaries.map((b, i) => (
        <Boundary key={`b-${i}`} x={b.x} y={b.y} width={b.width} height={b.height} label={b.label} />
      ))}
      {relationships.map((r) => {
        const from = registry.nodes.find((n) => n.id === r.from);
        const to = registry.nodes.find((n) => n.id === r.to);
        const mx = from && to ? (from.x + from.width / 2 + to.x + to.width / 2) / 2 : 0;
        const my = from && to ? (from.y + from.height / 2 + to.y + to.height / 2) / 2 : 0;
        // 라벨 자리는 예전대로 두 노드 중심의 중점이다(KAN-082 정할 것 1 — 이미 라벨을 그리던 템플릿은 자리를 두어
        // 그림이 바뀌지 않게 한다). 글은 다른 C4 템플릿과 같은 「설명 [기술]」이다.
        const text = c4RelationshipLabel(r);
        return (
          <g key={r.id}>
            <Edge from={r.from} to={r.to} routing="orthogonal" {...relationEdgeProps(r.kind)} />
            {text && <EdgeLabel x={mx + (r.labelOffset?.x ?? 0)} y={my + (r.labelOffset?.y ?? 0)} label={text} fontSize={10} />}
          </g>
        );
      })}
      {systems.map((s) =>
        s.external ? (
          <ExternalNode key={s.id} id={s.id} x={s.x} y={s.y} width={s.width} height={s.height} title={s.name} />
        ) : (
          <C4Box key={s.id} id={s.id} x={s.x} y={s.y} width={s.width} height={s.height} level={s.level ?? 'l1'} title={s.name} subtitle={s.description} fill={s.fill} />
        ),
      )}
      {people.map((p) =>
        p.external ? (
          <ExternalNode key={p.id} id={p.id} x={p.x} y={p.y} width={p.width} height={p.height} title={p.name} />
        ) : (
          <PersonNode key={p.id} id={p.id} x={p.x} y={p.y} width={p.width} height={p.height} title={p.name} />
        ),
      )}
      {legend && <LegendBlock {...legend} />}
    </Canvas>
  );
}

C4SystemLandscapeDiagram.displayName = 'C4SystemLandscapeDiagram';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
C4SystemLandscapeDiagram.vizBoxes = groupVizBoxes(C4SystemLandscapeDiagram);
