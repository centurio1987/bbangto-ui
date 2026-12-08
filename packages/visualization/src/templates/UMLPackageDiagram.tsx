import { type ReactNode } from 'react';
import { Canvas, type CanvasProps } from '../atoms/Canvas';
import { Node } from '../internal/parts/Node';
import { Edge } from '../internal/parts/Edge';
import { EdgeLabel } from '../internal/parts/EdgeLabel';
import { NodeLabel } from '../internal/parts/NodeLabel';
import { vvar } from '../tokens/contract';
import { resolveLabelFont } from '../tokens/labelFont';
import { groupVizBoxes } from '../internal/templateBoxes';

export type UMLPackageDependencyKind = 'import' | 'access' | 'merge';

export interface UMLPackageSpec {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  fill?: string;
}

export interface UMLPackageDependencySpec {
  id: string;
  from: string;
  to: string;
  kind?: UMLPackageDependencyKind;
  label?: string;
}

export interface UMLPackageDiagramData {
  packages: UMLPackageSpec[];
  dependencies?: UMLPackageDependencySpec[];
}

export interface UMLPackageDiagramProps extends Omit<CanvasProps, 'data' | 'children'> {
  children?: ReactNode;
  data?: UMLPackageDiagramData;
}

/** UML Package Diagram (VT-102) — folder(탭) 패키지 + «import»/«access» 의존 엣지. headless. */
/**
 * 중점 라벨을 중점에서 올리는 정도 — 글자 크기 배수(KAN-090). 예전에는 글자 바닥을 중점에 두어 글자 가운데가 중점보다 글자 크기의
 * 4분의 1 쯤 위였다(Storybook 「Message Label Wrapper Gate」에서 9px 글자로 2.0 ~ 2.3px). 연결선 라벨 원형은 글자 가운데를
 * 기준점에 두므로 그만큼 올려 가이드 없는 그림의 글자 위치를 지킨다.
 */
const LABEL_RISE = 0.25;

/**
 * @vizType VT-102 UML Package Diagram · A. 엔지니어링/소프트웨어 · dataShape: hierarchy, relationship · 구조: nested, relational
 * @useWhen 모듈/패키지 그룹의 구조를 정리할 때
 * @useWhen 패키지 간 의존 관계를 관리할 때
 * @avoidWhen 클래스 내부 구조는 Class(VT-101) 사용
 * @avoidWhen 물리 배포는 Deployment(VT-104) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */

export function UMLPackageDiagram({
  children,
  data,
  viewBox,
  width = '100%',
  height = '100%',
  title = 'UML package diagram',
  ...props
}: UMLPackageDiagramProps) {
  if (children != null || !data) {
    return (
      <Canvas data-viz-notation viewBox={viewBox} width={width} height={height} title={title} data-bbangto-viz-chart="uml-package" {...props}>
        {children}
      </Canvas>
    );
  }

  const packages = data.packages;
  const dependencies = data.dependencies ?? [];
  const nodes = packages.map((p) => ({ id: p.id, x: p.x, y: p.y, width: p.width, height: p.height }));

  const autoViewBox = viewBox ?? (() => {
    if (!nodes.length) return '0 0 600 300';
    const maxX = Math.max(...nodes.map((n) => n.x + n.width)) + 20;
    const maxY = Math.max(...nodes.map((n) => n.y + n.height)) + 20;
    return `0 0 ${maxX} ${maxY}`;
  })();

  return (
    <Canvas
      data-viz-notation
      data={{ nodes }}
      viewBox={autoViewBox}
      width={width}
      height={height}
      title={title}
      data-bbangto-viz-chart="uml-package"
      {...props}
    >
      {packages.map((p) => (
        <g key={p.id} data-bbangto-viz-package data-bbangto-viz-package-id={p.id}>
          <Node id={p.id} x={p.x} y={p.y} width={p.width} height={p.height} shape="folder" fill={p.fill} />
          <NodeLabel x={p.x} y={p.y + p.height / 2 + 7} width={p.width} title={p.label} fontSize={12} />
        </g>
      ))}
      {dependencies.map((d) => (
        <g key={d.id} data-bbangto-viz-package-dep data-bbangto-viz-package-dep-kind={d.kind ?? 'import'}>
          <Edge id={d.id} from={d.from} to={d.to} markerEnd="triangleOpen" strokeDasharray="6 4" strokeWidth={1.5} />
        </g>
      ))}
      {/* 의존 스테레오타입 라벨(엣지 중앙 근사 배치) */}
      {dependencies.map((d) => {
        const from = packages.find((p) => p.id === d.from);
        const to = packages.find((p) => p.id === d.to);
        if (!from || !to) return null;
        const mx = (from.x + from.width / 2 + to.x + to.width / 2) / 2;
        const my = (from.y + from.height / 2 + to.y + to.height / 2) / 2;
        const stereotype = d.label ?? (d.kind ? `«${d.kind}»` : null);
        if (!stereotype) return null;
        // 연결선 라벨 원형으로 그려 가이드의 라벨 장식이 닿는다(KAN-090). 가이드가 없으면 바탕 없이 예전 글자 위치 · 모양 그대로다
        return (
          <g key={`lbl-${d.id}`} data-bbangto-viz-package-dep-stereotype>
            <EdgeLabel
              x={mx}
              y={my - 9 * LABEL_RISE}
              label={stereotype}
              fontSize={9}
              fontFamily={resolveLabelFont(stereotype)}
              fill={vvar('boundary', 'labelColor')}
              bgFill="none"
            />
          </g>
        );
      })}
    </Canvas>
  );
}

UMLPackageDiagram.displayName = 'UMLPackageDiagram';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
UMLPackageDiagram.vizBoxes = groupVizBoxes(UMLPackageDiagram);
