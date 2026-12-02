import type { Meta, StoryObj } from '@storybook/react';
import {
  AutoSizeNode,
  C4ContextDiagram,
  Canvas,
  Edge,
  Flowchart,
  NodeLabel,
} from '@centurio1987/bbangto-ui-visualization';
import { expect, within } from 'storybook/test';
import { REAL_NODE } from './_wrapperDecor';

/**
 * 소비자 모양 예시 — 템플릿 둘을 한 그림에 끼워 넣고 바깥 선으로 잇는다(KAN-080 S11).
 *
 * 소비자는 그림 하나에 머리 글 · 여러 도식 · 그 사이를 잇는 선을 함께 그린다. 예전에는 템플릿이 자기 `<svg>` 를 그려
 * 바깥 그림에 넣으면 svg 안의 svg 가 되고, 바깥 Edge 가 템플릿 안 노드를 찾지 못했다(상류 이슈 P6). 그래서 소비자는
 * 템플릿을 거의 쓰지 않고 원자로 다시 그렸다.
 *
 * 지금은 템플릿에 `as="group"` · `id` · `x` · `y` 를 주면 바깥 Canvas 안의 `<g>` 로 그려지고, 바깥 Edge 가
 * `to="그룹id"`(그룹 상자) · `to="그룹id/노드id"`(안 노드)로 닿는다. 내용으로 크기를 정하는 노드(AutoSizeNode, 묶음 1)도
 * 같은 그림에 섞는다 — 한글 제목이 노드 상자를 넘지 않아야 한다(상류 이슈 P10).
 */

const meta = {
  title: 'VISUALIZATION/Embedding',
  component: Canvas,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Canvas>;

export default meta;
type Story = StoryObj<typeof meta>;

/** C4 그룹 자리와 크기 — 바깥 Edge 가 그룹 상자에 닿는지 볼 때 쓴다. */
const CTX = { x: 640, y: 90, width: 580, height: 390 };

export const TwoTemplatesLinked: Story = {
  render: () => (
    <Canvas viewBox="0 0 1240 720" width={1240} height={720} title="주문 · 결제 시스템 한눈에 보기">
      {/* 머리 */}
      <NodeLabel x={20} y={36} width={1200} title="주문 · 결제 시스템 한눈에 보기" subtitle="도식 둘을 한 그림에 넣고 바깥 선으로 잇는다" fontSize={18} />

      {/* 템플릿 하나 — 순서도 */}
      <Flowchart
        as="group"
        id="flow"
        x={20}
        y={90}
        viewBox="0 0 560 220"
        title="주문 처리 순서"
        data={{
          nodes: [
            { id: 'start', x: 40, y: 80, width: 140, height: 60, label: '주문 접수' },
            { id: 'pay', x: 340, y: 80, width: 160, height: 60, label: '결제 승인', shape: 'diamond' },
          ],
          edges: [{ id: 'e1', from: 'start', to: 'pay', label: '승인 요청' }],
        }}
      />

      {/* 템플릿 둘 — C4 시스템 맥락 */}
      <C4ContextDiagram
        as="group"
        id="ctx"
        x={CTX.x}
        y={CTX.y}
        viewBox={`0 0 ${CTX.width} ${CTX.height}`}
        title="결제 플랫폼 맥락"
        data={{
          boundary: { x: 10, y: 10, width: 560, height: 200, label: '결제 플랫폼' },
          persons: [{ id: 'cust', x: 340, y: 280, width: 180, height: 90, name: '고객' }],
          systems: [
            { id: 'pg', x: 40, y: 60, width: 180, height: 100, name: '결제 게이트웨이' },
            { id: 'ledger', x: 340, y: 60, width: 180, height: 100, name: '정산 원장' },
          ],
          relationships: [
            { id: 'r1', from: 'pg', to: 'ledger', label: '거래 기록', kind: 'call' },
            { id: 'r2', from: 'cust', to: 'ledger', label: '내역 조회', kind: 'call' },
          ],
        }}
      />

      {/* 내용으로 크기를 정하는 노드 */}
      <AutoSizeNode id="gw" x={440} y={560} title="API 게이트웨이" subtitle="주문과 결제 요청을 나눠 보낸다" maxWidth={240} />

      {/* 바깥 선 — 안 노드 둘과 그룹 하나. 꺾은선은 끝 구간을 늘 가로로 그어(geometry/routing.ts) 아래에서 들어가면
          상자 테두리를 따라 가므로, 아래에서 들어가는 둘은 직선으로 긋는다. */}
      <Edge id="gw-pay" from="gw" to="flow/pay" routing="straight" label="주문 요청" />
      <Edge id="gw-pg" from="gw" to="ctx/pg" routing="straight" label="결제 위임" />
      <Edge id="flow-ctx" from="flow" to="ctx" label="같은 주문" />
    </Canvas>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const root = canvasElement.querySelector('svg[data-bbangto-viz-canvas]') as SVGSVGElement;

    // 1. Canvas svg 는 바깥 하나뿐이고, 끼워 넣은 템플릿은 <g> 둘이다
    await expect(canvasElement.querySelectorAll('svg[data-bbangto-viz-canvas]').length).toBe(1);
    await expect(root.querySelectorAll('g[data-bbangto-viz-group="flow"]').length).toBe(1);
    await expect(root.querySelectorAll('g[data-bbangto-viz-group="ctx"]').length).toBe(1);

    /** 요소의 칠한 상자를 바깥 svg 좌표로 낸다 — 끼워 넣은 <g> 의 translate 까지 더한다. */
    const boxInRoot = (el: SVGGraphicsElement) => {
      const b = el.getBBox();
      const m = root.getScreenCTM()!.inverse().multiply(el.getScreenCTM()!);
      const p = new DOMPoint(b.x, b.y).matrixTransform(m);
      const q = new DOMPoint(b.x + b.width, b.y + b.height).matrixTransform(m);
      return { x: p.x, y: p.y, width: q.x - p.x, height: q.y - p.y };
    };
    const endOf = (edgeId: string) => {
      const path = root.querySelector(`path[data-bbangto-viz-edge-id="${edgeId}"]`) as SVGPathElement | null;
      return path ? path.getPointAtLength(path.getTotalLength()) : null;
    };
    const onBorder = (p: DOMPoint, b: { x: number; y: number; width: number; height: number }) => {
      const t = 2;
      const inside = p.x >= b.x - t && p.x <= b.x + b.width + t && p.y >= b.y - t && p.y <= b.y + b.height + t;
      const near = Math.min(
        Math.abs(p.x - b.x),
        Math.abs(p.x - b.x - b.width),
        Math.abs(p.y - b.y),
        Math.abs(p.y - b.y - b.height),
      );
      return inside && near <= t;
    };
    const innerShape = (group: string, id: string) =>
      root.querySelector(
        `g[data-bbangto-viz-group="${group}"] ${REAL_NODE}[data-bbangto-viz-node-id="${id}"] [data-bbangto-viz-node-shape]`,
      ) as SVGGraphicsElement;

    // 2. 바깥 Edge 가 끼워 넣은 템플릿 안 노드에 닿는다 — 그린 도형의 테두리에서 끝난다
    for (const [edgeId, group, id] of [
      ['gw-pay', 'flow', 'pay'],
      ['gw-pg', 'ctx', 'pg'],
    ] as const) {
      const end = endOf(edgeId);
      const shape = innerShape(group, id);
      await expect({ edgeId, drawn: !!end, shape: !!shape }).toEqual({ edgeId, drawn: true, shape: true });
      const box = boxInRoot(shape);
      await expect({ edgeId, end: [Math.round(end!.x), Math.round(end!.y)], box, onBorder: onBorder(end!, box) }).toMatchObject({
        edgeId,
        onBorder: true,
      });
    }

    // 3. 바깥 Edge 가 그룹 상자(자리 · viewBox 크기)에 닿는다
    const toGroup = endOf('flow-ctx');
    await expect(toGroup).not.toBeNull();
    await expect({ end: [Math.round(toGroup!.x), Math.round(toGroup!.y)], onBorder: onBorder(toGroup!, CTX) }).toMatchObject({
      onBorder: true,
    });

    // 4. 크기 노드의 글자가 노드 상자 안에 있다
    const auto = root.querySelector('[data-bbangto-viz-molecule="auto-size"]')!;
    const autoShape = auto.querySelector('[data-bbangto-viz-node-shape]') as SVGGeometryElement;
    const outside: string[] = [];
    for (const t of auto.querySelectorAll('text')) {
      const b = (t as SVGTextElement).getBBox();
      const corners: [number, number][] = [
        [b.x + 0.5, b.y + 0.5],
        [b.x + b.width - 0.5, b.y + 0.5],
        [b.x + b.width - 0.5, b.y + b.height - 0.5],
        [b.x + 0.5, b.y + b.height - 0.5],
      ];
      if (corners.some(([x, y]) => !autoShape.isPointInFill(new DOMPoint(x, y)))) outside.push(t.textContent ?? '');
    }
    await expect(outside).toEqual([]);

    // 5. 한글 라벨이 그려졌다
    const canvas = within(canvasElement);
    for (const label of ['주문 요청', '결제 위임', '같은 주문', '결제 게이트웨이', '주문 접수']) {
      await expect(canvas.getAllByText(label).length).toBeGreaterThan(0);
    }
  },
};
