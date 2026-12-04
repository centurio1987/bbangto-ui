import type { Meta, StoryObj } from '@storybook/react';
import {
  AutoSizeNode,
  C4ContextDiagram,
  Canvas,
  Edge,
  Flowchart,
  NodeLabel,
  autoNodeSize,
} from '@centurio1987/bbangto-ui-visualization';
import { expect, within } from 'storybook/test';
import { pathEndpoints } from './_edgeGeometryGate';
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

/** 내용으로 크기를 정하는 노드 — 선을 꺾는 높이를 노드 가운데로 잡으려고 같은 값으로 높이를 얻는다. */
const GW = { title: 'API 게이트웨이', subtitle: '주문과 결제 요청을 나눠 보낸다', maxWidth: 240 };
const GW_Y = 430;
const GW_MID_Y = GW_Y + autoNodeSize(GW).height / 2;

export const TwoTemplatesLinked: Story = {
  render: () => (
    <Canvas viewBox="0 0 1240 520" width={1240} height={520} title="주문 · 결제 시스템 한눈에 보기">
      {/* 머리 */}
      <NodeLabel x={20} y={36} width={1200} title="주문 · 결제 시스템 한눈에 보기" subtitle="도식 둘을 한 그림에 넣고 바깥 선으로 잇는다" fontSize={18} />

      {/* 템플릿 하나 — 순서도 */}
      <Flowchart
        as="group"
        id="flow"
        x={20}
        y={170}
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
        x={640}
        y={90}
        viewBox="0 0 580 390"
        title="결제 플랫폼 맥락"
        data={{
          boundary: { x: 10, y: 10, width: 560, height: 240, label: '결제 플랫폼' },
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
      <AutoSizeNode id="gw" x={502} y={GW_Y} {...GW} />

      {/* 바깥 선 — 안 노드 둘과 그룹 하나. 아래에서 들어가는 둘은 꺾는 점(waypoints)을 주어 ㄴ자로 긋는다. 꺾은선 기본
          경로는 끝 구간을 늘 가로로 그어(geometry/routing.ts) 상자 아랫변을 따라 간다. */}
      <Edge id="gw-pay" from="gw" to="flow/pay" fromSide="left" toSide="bottom" waypoints={[{ x: 440, y: GW_MID_Y }]} label="주문 요청" />
      <Edge id="gw-pg" from="gw" to="ctx/pg" fromSide="right" toSide="bottom" waypoints={[{ x: 770, y: GW_MID_Y }]} label="결제 위임" />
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

    /** 점에서 요소의 그린 윤곽선까지의 거리(바깥 svg 좌표). 채운 면이 아니라 눈에 보이는 테두리를 잰다. */
    const distToOutline = (p: DOMPoint, el: SVGGeometryElement) => {
      const m = root.getScreenCTM()!.inverse().multiply(el.getScreenCTM()!);
      const total = el.getTotalLength();
      let best = Infinity;
      for (let at = 0; at <= total; at += 1) {
        const q = el.getPointAtLength(at);
        const r = new DOMPoint(q.x, q.y).matrixTransform(m);
        best = Math.min(best, Math.hypot(r.x - p.x, r.y - p.y));
      }
      return best;
    };
    const shapeOf = (nodeId: string, scope: ParentNode = root) =>
      scope.querySelector(`${REAL_NODE}[data-bbangto-viz-node-id="${nodeId}"] [data-bbangto-viz-node-shape]`) as SVGGeometryElement;
    const group = (id: string) => root.querySelector(`g[data-bbangto-viz-group="${id}"]`)!;
    const boundary = group('ctx').querySelector('[data-bbangto-viz-boundary] rect') as SVGGeometryElement;
    const pay = shapeOf('pay', group('flow'));
    const pg = shapeOf('pg', group('ctx'));

    // 2. 바깥 선의 양 끝이 눈에 보이는 도형 테두리에 닿는다. 그룹으로 가는 선도 같다 — 그룹 상자가 여백까지 품으면 선이
    //    아무것도 없는 곳에서 시작하고 끝난다(검토 1번 의견).
    const ENDS: Record<string, [SVGGeometryElement, SVGGeometryElement]> = {
      'gw-pay': [shapeOf('gw'), pay],
      'gw-pg': [shapeOf('gw'), pg],
      'flow-ctx': [pay, boundary],
    };
    const outer = [...root.querySelectorAll<SVGPathElement>('path[data-bbangto-viz-edge-id]')].filter(
      (e) => !e.closest('g[data-bbangto-viz-group]'),
    );
    await expect(outer.map((e) => e.getAttribute('data-bbangto-viz-edge-id')).sort()).toEqual(Object.keys(ENDS).sort());
    for (const e of outer) {
      const id = e.getAttribute('data-bbangto-viz-edge-id')!;
      const total = e.getTotalLength();
      const gap = [
        distToOutline(e.getPointAtLength(0), ENDS[id][0]),
        distToOutline(e.getPointAtLength(total), ENDS[id][1]),
      ];
      await expect({ id, gap, touches: gap.every((g) => g <= 2.5) }).toMatchObject({ id, touches: true });

      // 3. 바깥 선은 가로 · 세로로만 간다 — 사선은 다른 도형과 경계선을 비스듬히 가로지른다
      const pts = pathEndpoints(e.getAttribute('d')!);
      const slanted = pts.slice(1).filter((p, i) => Math.abs(p.x - pts[i].x) > 1 && Math.abs(p.y - pts[i].y) > 1);
      await expect({ id, slanted }).toEqual({ id, slanted: [] });
    }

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
