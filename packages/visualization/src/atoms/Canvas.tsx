import React, { useId, useMemo, type ReactNode } from 'react';
import { CanvasContext } from '../context/CanvasContext';
import type { BBox, NodeSpec, EdgeSpec } from '../types/data';
import { vvar } from '../tokens/contract';
import { Markers } from './Marker';
import { useTextMeasurer, useVizFoundation } from '../styleGuide/VisualizationStyleGuideProvider';
import type { TextMeasurer } from '../geometry/text';

export interface CanvasProps extends Omit<React.SVGAttributes<SVGSVGElement>, 'role'> {
  children?: ReactNode;
  data?: { nodes: NodeSpec[]; edges?: EdgeSpec[] };
  viewBox?: string;
  width?: number | string;
  height?: number | string;
  title?: string;
  desc?: string;
  accessible?: 'img' | 'structured';
  markerStroke?: string;
  markerFill?: string;
  /** 화살촉 크기. 적지 않으면 스타일 가이드의 `edge.marker.size`. */
  markerSize?: number;
}

/** registry 에 올라가는 상자 하나. */
export interface VizBox extends BBox {
  id: string;
}

/** `vizBoxes` 가 받는 것 — 바깥 Provider 의 글자 폭 측정기 등 렌더 밖에서 크기를 정하는 데 필요한 값. */
export interface VizBoxesContext {
  measure?: TextMeasurer;
}

/**
 * 자식 컴포넌트 타입에 붙는 정적 함수 — 그 자식이 그릴 상자를 props 만으로 낸다(KAN-080). width · height 를 props 로 받지
 * 않는 노드(크기 노드)나 안에 노드를 여럿 그리는 부품이 이것으로 Canvas registry 에 상자를 올린다. 렌더 도중에 registry 에
 * 써 넣지 않는 것은 형제 렌더 순서에 기대지 않으려는 것이다 — 정적 함수는 서버 렌더 한 번으로 끝난다.
 */
export type VizBoxesFn<P = unknown> = (props: P, ctx: VizBoxesContext) => readonly VizBox[];

function buildRegistryFromData(nodes: NodeSpec[]): Record<string, BBox> {
  const reg: Record<string, BBox> = {};
  for (const n of nodes) {
    reg[n.id] = { x: n.x, y: n.y, width: n.width, height: n.height };
  }
  return reg;
}

/** 직접 자식 중 타입에 `vizBoxes` 가 붙은 것의 상자. */
function scanChildBoxes(children: ReactNode, ctx: VizBoxesContext): Record<string, BBox> {
  const reg: Record<string, BBox> = {};
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;
    const fn = (child.type as { vizBoxes?: VizBoxesFn }).vizBoxes;
    if (typeof fn !== 'function') return;
    for (const b of fn(child.props, ctx)) reg[b.id] = { x: b.x, y: b.y, width: b.width, height: b.height };
  });
  return reg;
}

function scanChildRegistry(children: ReactNode, ctx: VizBoxesContext): Record<string, BBox> {
  const reg: Record<string, BBox> = {};
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;
    if (typeof (child.type as { vizBoxes?: VizBoxesFn }).vizBoxes === 'function') return;
    const p = child.props as Record<string, unknown>;
    const id = p['id'];
    if (
      typeof id === 'string' &&
      typeof p['x'] === 'number' &&
      typeof p['y'] === 'number' &&
      typeof p['width'] === 'number' &&
      typeof p['height'] === 'number'
    ) {
      reg[id] = {
        x: p['x'] as number,
        y: p['y'] as number,
        width: p['width'] as number,
        height: p['height'] as number,
      };
    }
  });
  return { ...reg, ...scanChildBoxes(children, ctx) };
}

export const Canvas = React.forwardRef<SVGSVGElement, CanvasProps>(
  (
    {
      children,
      data,
      viewBox,
      width = '100%',
      height = '100%',
      title,
      desc,
      accessible = 'img',
      markerStroke,
      markerFill,
      markerSize,
      style,
      ...props
    },
    ref,
  ) => {
    const uid = useId().replace(/:/g, 'c');
    const foundation = useVizFoundation();
    const measure = useTextMeasurer();

    // data 가 있으면 data 의 노드가 registry 다(자식의 x · y · width · height 는 보지 않는다 — 예전과 같다). 어느 쪽이든
    // 타입에 `vizBoxes` 가 붙은 직접 자식의 상자는 더한다(KAN-080).
    const registry = useMemo<Record<string, BBox>>(() => {
      const ctx: VizBoxesContext = { measure };
      if (data) return { ...buildRegistryFromData(data.nodes), ...scanChildBoxes(children, ctx) };
      return scanChildRegistry(children, ctx);
    }, [data, children, measure]);

    const ctxValue = useMemo(() => ({ registry, uid }), [registry, uid]);

    const titleId = `${uid}-title`;
    const descId = `${uid}-desc`;
    const hasTitle = Boolean(title);
    const hasDesc = Boolean(desc);

    const effectiveBg = vvar('canvas', 'bg');

    return (
      <CanvasContext.Provider value={ctxValue}>
        <svg
          ref={ref}
          role={accessible === 'structured' ? 'group' : 'img'}
          aria-labelledby={
            hasTitle
              ? [titleId, hasDesc ? descId : ''].filter(Boolean).join(' ')
              : undefined
          }
          viewBox={viewBox}
          width={width}
          height={height}
          style={{ overflow: 'visible', background: effectiveBg, ...style }}
          data-bbangto-viz-canvas
          data-bbangto-viz-canvas-uid={uid}
          {...props}
        >
          {hasTitle && <title id={titleId}>{title}</title>}
          {hasDesc && <desc id={descId}>{desc}</desc>}
          <defs>
            <Markers
              uid={uid}
              stroke={markerStroke}
              fill={markerFill}
              size={markerSize ?? foundation.edge.marker.size}
            />
          </defs>
          {children}
        </svg>
      </CanvasContext.Provider>
    );
  },
);

Canvas.displayName = 'Canvas';
