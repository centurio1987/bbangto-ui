import { type ReactNode } from 'react';
import { Canvas } from '../atoms/Canvas';
import type { CanvasProps } from '../atoms/Canvas';
import { Edge } from '../internal/parts/Edge';
import { LegendBlock } from '../internal/parts/LegendBlock';
import { ClassBox } from '../internal/parts/ClassBox';
import { EntityTable } from '../internal/parts/EntityTable';
import { relationLegendBox, type RelationLegendOption } from '../molecules/LegendBlock';
import { relationEdgeProps, usedRelationKinds } from '../atoms/relationKind';
import type { EntityAttribute } from '../molecules/EntityTable';
import type { C4RelationshipSpec } from './c4Types';
import { c4RelationshipLabel } from './c4Types';
import { groupVizBoxes } from '../internal/templateBoxes';

export type C4CodeElementKind = 'class' | 'entity' | 'generic';

export interface C4CodeElementSpec {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  kind?: C4CodeElementKind;
  // class
  attributes?: string[];
  methods?: string[];
  // entity
  columns?: EntityAttribute[];
}

export interface C4CodeDiagramData {
  elements: C4CodeElementSpec[];
  relationships?: C4RelationshipSpec[];
  /** 관계 종류가 둘 이상 쓰이면 붙는 범례의 위치 · 이름 바꾸기. `false` 면 그리지 않는다(KAN-082). */
  legend?: RelationLegendOption | false;
}

export interface C4CodeDiagramProps extends Omit<CanvasProps, 'data' | 'children'> {
  children?: ReactNode;
  data?: C4CodeDiagramData;
}

/**
 * @vizType VT-112 C4 Code · A. 엔지니어링/소프트웨어 · dataShape: hierarchy, relationship · 구조: nested, relational
 * @useWhen 코드 수준 요소(클래스/인터페이스) 구조를 표현할 때
 * @avoidWhen 컴포넌트 책임 수준은 C4 Component(VT-111) 사용
 * @avoidWhen 표준 UML 클래스는 Class(VT-101) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function C4CodeDiagram({
  children,
  data,
  viewBox,
  width = '100%',
  height = '100%',
  title = 'C4 Code Diagram',
  ...props
}: C4CodeDiagramProps) {
  if (children) {
    return (
      <Canvas viewBox={viewBox} width={width} height={height} title={title} {...props}>
        {children}
      </Canvas>
    );
  }

  const elements = data?.elements ?? [];
  const relationships = data?.relationships ?? [];

  const allNodes = elements.map((e) => ({ id: e.id, x: e.x, y: e.y, width: e.width, height: e.height }));

  const legend = relationLegendBox(allNodes, usedRelationKinds(relationships), data?.legend);

  const autoViewBox = viewBox ?? (() => {
    if (!allNodes.length) return '0 0 600 300';
    const maxX = Math.max(...allNodes.map((n) => n.x + n.width), legend ? legend.x + legend.width : 0) + 20;
    const maxY = Math.max(...allNodes.map((n) => n.y + n.height), legend ? legend.y + legend.height : 0) + 20;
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
      {elements.map((el) => {
        if (el.kind === 'entity') {
          return (
            <EntityTable
              key={el.id}
              id={el.id}
              x={el.x}
              y={el.y}
              width={el.width}
              name={el.name}
              attributes={el.columns}
            />
          );
        }
        // default: class or generic → ClassBox
        return (
          <ClassBox
            key={el.id}
            id={el.id}
            x={el.x}
            y={el.y}
            width={el.width}
            height={el.height}
            name={el.name}
            attributes={el.attributes}
            methods={el.methods}
          />
        );
      })}
      {relationships.map((r) => (
        <Edge
          key={r.id}
          from={r.from}
          to={r.to}
          markerEnd="triangleOpen"
          strokeWidth={1.5}
          label={c4RelationshipLabel(r)} labelOffset={r.labelOffset}
          labelFontSize={10}
          {...relationEdgeProps(r.kind)}
        />
      ))}
      {legend && <LegendBlock {...legend} />}
    </Canvas>
  );
}

C4CodeDiagram.displayName = 'C4CodeDiagram';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
C4CodeDiagram.vizBoxes = groupVizBoxes(C4CodeDiagram);
