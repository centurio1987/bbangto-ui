import { type ReactNode } from 'react';
import { Canvas } from '../atoms/Canvas';
import type { CanvasProps } from '../atoms/Canvas';
import { Edge } from '../internal/parts/Edge';
import { compositeOver } from '@centurio1987/bbangto-ui-tokens';
import { vvar } from '../tokens/contract';
import { resolveLabelFont } from '../tokens/labelFont';
import { pickOnInk, surfacesFor } from '../tokens/onInk';
import { useVizFoundation } from '../styleGuide/VisualizationStyleGuideProvider';
import { groupVizBoxes } from '../internal/templateBoxes';

export interface RequirementNodeSpec {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  text?: string;
  risk?: string;
  verifyMethod?: string;
  kind?: string;
}

export interface RequirementEdgeSpec {
  id: string;
  from: string;
  to: string;
  kind?: 'contains' | 'copies' | 'derives' | 'satisfies' | 'verifies' | 'refines' | 'traces';
}

export interface RequirementDiagramProps extends Omit<CanvasProps, 'data' | 'children'> {
  children?: ReactNode;
  data?: {
    requirements: RequirementNodeSpec[];
    edges?: RequirementEdgeSpec[];
  };
}

const HEADER_H = 38;
/** 머리 띠 음영 — 표 면 위에 얹는 반투명 검정(가이드와 무관한 음영 장치). */
const HEADER_SHADE = 0.06;
const PAD = 7;
const LINE_H = 14;

interface ReqNodeProps {
  req: RequirementNodeSpec;
}

function ReqNode({ req }: ReqNodeProps) {
  const stroke = vvar('edge', 'stroke');
  const titleFont = vvar('typography', 'titleFont');
  const monoFont = vvar('typography', 'monoFont');
  const headerFill = `rgba(0,0,0,${HEADER_SHADE})`;
  // 머리 글자는 표 면(shape.fill)에 검정 6% 를 얹은 띠 위에 있어, 그 합성색으로 글자색을 고른다.
  // 본문은 표 면 위라 on-shape-fill 이다. 둘 다 흐리게(opacity) 쓰지 않는다(KAN-061).
  const foundation = useVizFoundation();
  const headerInk = pickOnInk(
    foundation,
    surfacesFor(foundation, foundation.shape.fill).map((s) => compositeOver({ r: 0, g: 0, b: 0, a: HEADER_SHADE }, s)),
  );
  const bodyInk = vvar('on', 'shape', 'fill');

  const { x, y, width, height, name, text, risk, verifyMethod, kind = 'requirement' } = req;

  const lines: string[] = [];
  if (text) lines.push(`text: ${text}`);
  if (risk) lines.push(`risk: ${risk}`);
  if (verifyMethod) lines.push(`verify: ${verifyMethod}`);

  return (
    <g data-bbangto-viz-requirement data-bbangto-viz-requirement-id={req.id}>
      {/* outer box */}
      <rect data-viz-part="shape" x={x} y={y} width={width} height={height} style={{ stroke, strokeWidth: 1.5 }} />
      {/* header background */}
      <rect x={x} y={y} width={width} height={HEADER_H} style={{ fill: headerFill, stroke, strokeWidth: 1.5 }} />
      {/* stereotype */}
      <text
        x={x + width / 2}
        y={y + 11}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={monoFont}
        fontSize={9}
        style={{ fill: headerInk }}
      >
        {`«${kind}»`}
      </text>
      {/* name */}
      <text
        data-bbangto-viz-requirement-name
        x={x + width / 2}
        y={y + 26}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={titleFont}
        fontSize={12}
        fontWeight={700}
        style={{ fill: headerInk }}
      >
        {name}
      </text>
      {/* divider */}
      <line x1={x} y1={y + HEADER_H} x2={x + width} y2={y + HEADER_H} style={{ stroke, strokeWidth: 1.5 }} />
      {/* body lines */}
      {lines.map((line, i) => (
        <text
          key={i}
          x={x + PAD}
          y={y + HEADER_H + PAD + i * LINE_H + LINE_H / 2}
          textAnchor="start"
          dominantBaseline="central"
          fontFamily={resolveLabelFont(line)}
          fontSize={9}
          style={{ fill: bodyInk }}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/**
 * @vizType VT-118 Requirement Diagram · A. 엔지니어링/소프트웨어 · dataShape: relationship · 구조: nested, relational
 * @useWhen 요구-검증-충족(satisfy/verify) 추적성을 모델링할 때
 * @avoidWhen 기능 범위 정의는 Use Case(VT-105) 사용
 * @seeTypeMeta 유형 87종 채택 메타 정본 — `@centurio1987/bbangto-ui-visualization/type-meta`의 selectVizTypes()/vizTypeRegistry, 파일로는 type.manifest.json
 */
export function RequirementDiagram({
  children,
  data,
  viewBox,
  width = '100%',
  height = '100%',
  title = 'Requirement Diagram',
  ...props
}: RequirementDiagramProps) {
  if (children) {
    return (
      <Canvas data-viz-notation viewBox={viewBox} width={width} height={height} title={title} {...props}>
        {children}
      </Canvas>
    );
  }

  const reqs = data?.requirements ?? [];
  const edges = data?.edges ?? [];

  const autoViewBox = viewBox ?? (() => {
    if (!reqs.length) return '0 0 600 200';
    const maxX = Math.max(...reqs.map((r) => r.x + r.width)) + 20;
    const maxY = Math.max(...reqs.map((r) => r.y + r.height)) + 20;
    return `0 0 ${maxX} ${maxY}`;
  })();

  return (
    <Canvas
      data-viz-notation
      data={{ nodes: reqs.map((r) => ({ id: r.id, x: r.x, y: r.y, width: r.width, height: r.height })) }}
      viewBox={autoViewBox}
      width={width}
      height={height}
      title={title}
      {...props}
    >
      {reqs.map((r) => (
        <ReqNode key={r.id} req={r} />
      ))}
      {edges.map((e) => (
        <Edge
          key={e.id}
          from={e.from}
          to={e.to}
          markerEnd="arrowOpen"
          strokeWidth={1.5}
          strokeDasharray="5 3"
        />
      ))}
    </Canvas>
  );
}

RequirementDiagram.displayName = 'RequirementDiagram';
/** 끼워 넣은(`as="group"`) 그림의 그룹 · 안 노드 상자를 바깥 Canvas 에 올린다(KAN-080). */
RequirementDiagram.vizBoxes = groupVizBoxes(RequirementDiagram);
