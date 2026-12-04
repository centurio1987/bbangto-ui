import type { BBox } from '../types/data';

/**
 * 노드와 범례를 다 담는 viewBox — 원점에서 가장 먼 오른쪽 · 아래까지 재고 오른쪽 20, 아래 `padBottom` 을 더한다.
 * 범례를 함께 그리는 템플릿이 같은 식을 저마다 적던 것을 모았다(KAN-080). 왼쪽 · 위로 넓히지는 않는다.
 */
export function fitViewBox(nodes: readonly BBox[], legend: BBox | null, padBottom: number): string {
  const all = legend ? [...nodes, legend] : nodes;
  return `0 0 ${Math.max(0, ...all.map((n) => n.x + n.width)) + 20} ${Math.max(0, ...all.map((n) => n.y + n.height)) + padBottom}`;
}
