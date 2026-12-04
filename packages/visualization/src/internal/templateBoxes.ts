import React, { type ReactNode } from 'react';
import { Canvas, canvasRegistry, groupShift, isBox, parseViewBox } from '../atoms/Canvas';
import type { BBox } from '../types/data';
import type { CanvasProps, VizBox, VizBoxesFn } from '../atoms/Canvas';

/** 끼워 넣을 수 있는 템플릿이 받는 props 중 상자를 정하는 데 쓰는 것. */
export interface GroupPlacement {
  as?: CanvasProps['as'];
  id?: string;
  x?: number | string;
  y?: number | string;
}

type WithVizBoxes = { vizBoxes?: VizBoxesFn<Record<string, unknown>> };

/**
 * 그린 것을 감싸는 상자 — 노드 목록과, Canvas 의 직접 자식 중 x · y · width · height 를 가진 것(경계 · 범례 등). viewBox 를
 * 쓰지 않는 것은 여백 때문이다 — 여백이 든 상자로 가는 선은 아무것도 없는 곳에서 끝난다(KAN-080 검토).
 */
function contentBox(nodes: readonly BBox[], children: ReactNode): BBox | null {
  const boxes = [...nodes];
  React.Children.forEach(children, (c) => {
    if (React.isValidElement<object>(c) && isBox(c.props)) boxes.push(c.props);
  });
  if (!boxes.length) return null;
  const x = Math.min(...boxes.map((b) => b.x));
  const y = Math.min(...boxes.map((b) => b.y));
  return {
    x,
    y,
    width: Math.max(...boxes.map((b) => b.x + b.width)) - x,
    height: Math.max(...boxes.map((b) => b.y + b.height)) - y,
  };
}

/**
 * 템플릿의 정적 함수 `vizBoxes` 를 만든다(KAN-080 S10). 템플릿을 `as="group"` 으로 남의 Canvas 안에 끼워 넣으면, 바깥
 * Canvas 가 이 함수로 그룹 상자(`id` — 그린 것을 감싸는 상자)와 안 노드 상자(`id/노드id`)를 자기 registry 에 올린다. 그래야 바깥 Edge 가
 * `to="그룹id"` · `to="그룹id/노드id"` 로 그룹과 안 노드에 닿는다.
 *
 * 상자는 템플릿 함수를 한 번 불러 돌려받은 Canvas 요소의 props 에서 얻는다 — 노드 위치 목록은 Canvas 가 쓰는 `canvasRegistry`
 * 로, 옮길 거리는 Canvas 가 `<g>` 를 옮기는 것과 같은 식(x − viewBox 왼쪽, y − viewBox 위)으로 낸다. 그리는 길과 상자를 내는
 * 길이 같은 함수를 지나므로 둘이 갈리지 않는다. 렌더 밖에서 부르므로 **템플릿 본체는 훅을 부르지 않아야 한다** — 훅이 필요하면
 * 안쪽 부품으로 내린다(ArchiMateDiagram 의 글자색이 그렇다). 템플릿이 다른 템플릿을 돌려주면(층별 ArchiMate 처럼) 그 템플릿의
 * `vizBoxes` 를 따른다.
 *
 * `as` 가 `'group'` 이 아니면 아무것도 올리지 않는다 — 단독 그림의 노드는 예전처럼 바깥 registry 와 따로다. `id` 가 없으면
 * 바깥 Edge 가 가리킬 이름이 없으므로 올리지 않고 알린다.
 */
export function groupVizBoxes<P extends GroupPlacement>(template: (props: P) => ReactNode): VizBoxesFn<P> {
  return (props, ctx) => {
    if (props.as !== 'group') return [];
    const gid = props.id;
    if (typeof gid !== 'string' || gid === '') {
      // 바깥 Edge 가 가리킬 이름이 없다. 함수 이름은 소비자 번들의 압축에서 바뀌므로 displayName 을 쓴다.
      console.warn(`[bbangto/diagram] ${(template as { displayName?: string }).displayName} as="group" needs an id`);
      return [];
    }
    const out = template(props);
    if (!React.isValidElement<Record<string, unknown>>(out)) return [];
    if (out.type !== Canvas) {
      const next = (out.type as WithVizBoxes).vizBoxes;
      return next ? next(out.props, ctx) : [];
    }
    const cp = out.props as CanvasProps;
    const registry = canvasRegistry({ data: cp.data, children: cp.children }, ctx);
    // 템플릿은 남은 props 를 Canvas 로 넘기므로 Canvas 가 받은 x · y 가 그룹 자리다 — Canvas 가 <g> 를 옮긴 것과 같은 값을 쓴다.
    const { dx, dy } = groupShift(cp.viewBox, cp.x, cp.y);
    const self = contentBox(Object.values(registry), cp.children) ?? parseViewBox(cp.viewBox);
    const boxes: VizBox[] = [];
    const add = (id: string, b: BBox) => boxes.push({ id, x: b.x + dx, y: b.y + dy, width: b.width, height: b.height });
    if (self) add(gid, self);
    for (const id in registry) add(`${gid}/${id}`, registry[id]!);
    return boxes;
  };
}
