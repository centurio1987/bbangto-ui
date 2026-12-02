import React, { useContext, useId, useMemo, type ReactNode } from 'react';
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
  /**
   * 그릴 뿌리. `'group'` 이면 자기 `<svg>` 대신 바깥 Canvas 안의 `<g>` 로 그린다(KAN-080) — 템플릿을 남의 그림에 끼워 넣을 때
   * 템플릿에 준다(템플릿은 남은 props 를 Canvas 로 넘긴다). viewBox 의 왼쪽 위가 `x` · `y` 에 오도록 옮기기만 하고 크기는 바꾸지
   * 않는다 — `width` · `height` 와 viewBox 의 크기는 쓰지 않는다. 화살촉은 바깥 Canvas 의 정의를 쓰므로 `markerStroke` ·
   * `markerFill` · `markerSize` 도 쓰지 않는다. 안의 Edge 는 이 Canvas 의 노드를 잇는다. 바깥 Edge 가 안 노드를 이으려면
   * 템플릿의 정적 함수 `vizBoxes` 가 바깥 registry 에 `그룹id/노드id` 로 상자를 올려야 한다(노드와 선을 그리는 템플릿).
   * 바깥 Canvas 가 없으면 `'svg'` 처럼 그리고 알린다. 기본 `'svg'`.
   */
  as?: 'svg' | 'group';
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

/** viewBox 문자열의 왼쪽 위와 크기. 숫자 넷이 아니면 null. */
export function parseViewBox(viewBox: string | undefined): BBox | null {
  if (!viewBox) return null;
  const n = viewBox.trim().split(/[\s,]+/).map(Number);
  if (n.length !== 4 || n.some((v) => !Number.isFinite(v))) return null;
  return { x: n[0]!, y: n[1]!, width: n[2]!, height: n[3]! };
}

/**
 * `as="group"` 인 Canvas 가 `<g>` 를 옮기는 거리 — viewBox 의 왼쪽 위가 `x` · `y` 에 오게 한다. viewBox 가 없으면 원점이 온다.
 * 템플릿의 `vizBoxes`(internal/templateBoxes)도 이 함수로 상자를 옮긴다 — 그린 자리와 상자가 갈리지 않게 한다.
 */
export function groupShift(
  viewBox: string | undefined,
  x: number | string | undefined,
  y: number | string | undefined,
): { dx: number; dy: number } {
  const vb = parseViewBox(viewBox);
  return { dx: Number(x ?? 0) - (vb?.x ?? 0), dy: Number(y ?? 0) - (vb?.y ?? 0) };
}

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

/**
 * Canvas 가 노드 위치 목록(registry)으로 쓰는 상자. data 가 있으면 data 의 노드가 registry 다(자식의 x · y · width · height 는
 * 보지 않는다 — 예전과 같다). 어느 쪽이든 타입에 `vizBoxes` 가 붙은 직접 자식의 상자는 더한다(KAN-080). 끼워 넣은 템플릿의
 * `vizBoxes` 도 이 함수로 같은 상자를 얻는다 — 그리는 길과 상자를 내는 길이 갈리지 않게 한다.
 */
export function canvasRegistry(
  props: { data?: CanvasProps['data']; children?: ReactNode },
  ctx: VizBoxesContext,
): Record<string, BBox> {
  if (props.data) return { ...buildRegistryFromData(props.data.nodes), ...scanChildBoxes(props.children, ctx) };
  return scanChildRegistry(props.children, ctx);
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
      as = 'svg',
      ...props
    },
    ref,
  ) => {
    const uid = useId().replace(/:/g, 'c');
    const foundation = useVizFoundation();
    const measure = useTextMeasurer();
    const outer = useContext(CanvasContext);
    const group = as === 'group' && outer !== null;
    if (as === 'group' && outer === null) {
      console.warn('[bbangto/diagram] Canvas as="group" outside a Canvas; rendering <svg>');
    }

    const registry = useMemo<Record<string, BBox>>(
      () => canvasRegistry({ data, children }, { measure }),
      [data, children, measure],
    );

    // 끼워 넣으면 안의 Edge 가 바깥 Canvas 의 화살촉 정의(바깥 uid)를 가리킨다.
    const markerUid = group ? outer.uid : uid;
    const ctxValue = useMemo(() => ({ registry, uid: markerUid }), [registry, markerUid]);

    const titleId = `${uid}-title`;
    const descId = `${uid}-desc`;
    const hasTitle = Boolean(title);
    const hasDesc = Boolean(desc);
    // 제목 · 설명과 그 이름표 — svg 로 그리든 <g> 로 그리든 같다.
    const labelledBy = hasTitle ? [titleId, hasDesc ? descId : ''].filter(Boolean).join(' ') : undefined;
    const heading = (
      <>
        {hasTitle && <title id={titleId}>{title}</title>}
        {hasDesc && <desc id={descId}>{desc}</desc>}
      </>
    );

    const effectiveBg = vvar('canvas', 'bg');

    if (group) {
      // svg 에만 뜻이 있는 속성은 <g> 에 넘기지 않는다. x · y 는 옮길 자리다.
      const { x, y, preserveAspectRatio: _par, xmlns: _xmlns, ...gProps } = props;
      void _par;
      void _xmlns;
      const { dx, dy } = groupShift(viewBox, x, y);
      return (
        <CanvasContext.Provider value={ctxValue}>
          <g
            role="group"
            aria-labelledby={labelledBy}
            transform={`translate(${dx} ${dy})`}
            style={style}
            data-bbangto-viz-group={typeof props.id === 'string' ? props.id : ''}
            {...(gProps as React.SVGAttributes<SVGGElement>)}
          >
            {heading}
            {children}
          </g>
        </CanvasContext.Provider>
      );
    }

    return (
      <CanvasContext.Provider value={ctxValue}>
        <svg
          ref={ref}
          role={accessible === 'structured' ? 'group' : 'img'}
          aria-labelledby={labelledBy}
          viewBox={viewBox}
          width={width}
          height={height}
          style={{ overflow: 'visible', background: effectiveBg, ...style }}
          data-bbangto-viz-canvas
          data-bbangto-viz-canvas-uid={uid}
          {...props}
        >
          {heading}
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
