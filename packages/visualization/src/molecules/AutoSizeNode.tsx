import React, { type ReactNode } from 'react';
import { Node } from '../internal/parts/Node';
import { NodeLabel } from '../internal/parts/NodeLabel';
import type { VizBoxesFn } from '../atoms/Canvas';
import { autoNodeSize, type AutoNodeSizeInput } from '../geometry/nodeSize';
import { useTextMeasurer } from '../styleGuide/VisualizationStyleGuideProvider';

export interface AutoSizeNodeProps extends Omit<AutoNodeSizeInput, 'measure'> {
  /** 주면 Canvas registry 에 이 id 로 상자가 올라가 Edge 가 이을 수 있다. */
  id?: string;
  /** 왼쪽 위 꼭짓점(Node 와 같다). */
  x: number;
  y: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number | string;
  strokeDasharray?: string;
  /** 글자색. 적지 않으면 NodeLabel 기본값(기본 노드 면 위 글자색). */
  labelFill?: string;
  children?: ReactNode;
}

/**
 * 크기를 받지 않는 노드 분자 — 제목 · 부제 · 도형으로 크기를 정한다(`autoNodeSize`, KAN-080).
 * 줄 수가 다른 노드끼리도 안쪽 여백이 같다. Canvas 의 직접 자식이면 정적 `vizBoxes` 로 registry 에 상자가 올라간다.
 */
const AutoSizeNodeBase = React.forwardRef<SVGGElement, AutoSizeNodeProps>((props, ref) => {
  const measure = useTextMeasurer();
  const {
    id,
    x,
    y,
    title,
    subtitle,
    shape = 'rect',
    fontSize = 13,
    fontWeight = 700,
    fill,
    stroke,
    strokeWidth,
    strokeDasharray,
    labelFill,
    children,
  } = props;
  const size = autoNodeSize({ ...props, measure });

  return (
    <g ref={ref} data-bbangto-viz-molecule="auto-size" data-bbangto-viz-molecule-id={id}>
      <Node
        id={id}
        x={x}
        y={y}
        width={size.width}
        height={size.height}
        shape={shape}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeDasharray={strokeDasharray}
      />
      <NodeLabel
        x={x}
        y={y + size.height / 2}
        width={size.width}
        height={size.height}
        shape={shape}
        title={title}
        subtitle={subtitle}
        fontSize={fontSize}
        fontWeight={fontWeight}
        maxLines={size.lines.length}
        fill={labelFill}
      />
      {children}
    </g>
  );
});

AutoSizeNodeBase.displayName = 'AutoSizeNode';

const vizBoxes: VizBoxesFn<AutoSizeNodeProps> = (props, ctx) => {
  if (!props.id) return [];
  const { width, height } = autoNodeSize({ ...props, measure: ctx.measure });
  return [{ id: props.id, x: props.x, y: props.y, width, height }];
};

export const AutoSizeNode = Object.assign(AutoSizeNodeBase, { vizBoxes });
