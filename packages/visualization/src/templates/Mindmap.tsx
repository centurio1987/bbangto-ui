import React, { type ReactNode } from 'react';
import { Canvas } from '../atoms/Canvas';
import type { CanvasProps } from '../atoms/Canvas';
import { Node } from '../internal/parts/Node';
import { Edge } from '../internal/parts/Edge';
import { NodeLabel } from '../internal/parts/NodeLabel';
import { vvar } from '../tokens/contract';
import { groupVizBoxes } from '../internal/templateBoxes';

export interface MindmapNodeSpec {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  level?: number;
  fill?: string;
  stroke?: string;
}

export interface MindmapEdgeSpec {
  id: string;
  from: string;
  to: string;
}

export interface MindmapProps extends Omit<CanvasProps, 'data' | 'children'> {
  children?: ReactNode;
  data?: {
    nodes: MindmapNodeSpec[];
    edges?: MindmapEdgeSpec[];
  };
}

const LEVEL_KEYS = ['p2', 'p5', 'p6', 'p4'] as const;

function levelKey(level: number): (typeof LEVEL_KEYS)[number] {
  return LEVEL_KEYS[level] ?? LEVEL_KEYS[LEVEL_KEYS.length - 1]!;
}

function levelFill(level: number, overrideFill?: string): string {
  return overrideFill ?? vvar('palette', levelKey(level));
}

/**
 * @vizType VT-301 Mindmap · C. 계층·관계 · dataShape: hierarchy · 구조: nested, relational
 * @useWhen 중심 주제에서 방사형으로 아이디어를 확장할 때
 * @useWhen 브레인스토밍 구조를 잡을 때
 * @avoidWhen 라벨 붙은 개념 관계망은 Concept Map(VT-302) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function Mindmap({
  children,
  data,
  viewBox,
  width = '100%',
  height = '100%',
  title = 'Mindmap',
  ...props
}: MindmapProps) {
  if (children) {
    return (
      <Canvas viewBox={viewBox} width={width} height={height} title={title} {...props}>
        {children}
      </Canvas>
    );
  }

  const nodes = data?.nodes ?? [];
  const edges = data?.edges ?? [];

  const autoViewBox = viewBox ?? (() => {
    if (!nodes.length) return '0 0 600 400';
    const maxX = Math.max(...nodes.map((n) => n.x + n.width)) + 20;
    const maxY = Math.max(...nodes.map((n) => n.y + n.height)) + 20;
    return `0 0 ${maxX} ${maxY}`;
  })();

  return (
    <Canvas
      data={{ nodes }}
      viewBox={autoViewBox}
      width={width}
      height={height}
      title={title}
      {...props}
    >
      {nodes.map((n) => (
        <React.Fragment key={n.id}>
          <Node
            id={n.id}
            x={n.x}
            y={n.y}
            width={n.width}
            height={n.height}
            shape={n.level === 0 ? 'rounded' : 'stadium'}
            fill={levelFill(n.level ?? 1, n.fill)}
            stroke={n.stroke}
            strokeWidth={n.level === 0 ? 2.5 : 1.5}
          />
          <NodeLabel
            x={n.x}
            y={n.y + n.height / 2}
            width={n.width}
            title={n.label}
            fontSize={n.level === 0 ? 13 : 11}
            // 면과 같은 팔레트 키의 글자색. fill 을 직접 주면 종전 글자색을 둔다(KAN-061).
            fill={n.fill === undefined ? vvar('on', 'palette', levelKey(n.level ?? 1)) : vvar('edge', 'stroke')}
          />
        </React.Fragment>
      ))}
      {/* Mindmap edges: curved, no arrowheads */}
      {edges.map((e) => (
        <Edge
          key={e.id}
          from={e.from}
          to={e.to}
          routing="curved"
          markerEnd="none"
          strokeWidth={1.5}
        />
      ))}
    </Canvas>
  );
}

Mindmap.displayName = 'Mindmap';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
Mindmap.vizBoxes = groupVizBoxes(Mindmap);
