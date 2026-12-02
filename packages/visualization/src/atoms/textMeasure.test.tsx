import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { VisualizationStyleGuideProvider } from '../styleGuide/VisualizationStyleGuideProvider';
import type { VisualizationStyleGuide } from '../styleGuide/VisualizationStyleGuide';
import { baseVisualizationFoundation } from '../tokens/base';
import type { TextMeasurer, TextMeasureRequest } from '../geometry/text';
import { Canvas } from './Canvas';
import { Edge } from './Edge';
import { EdgeLabel, edgeLabelBox } from './EdgeLabel';
import { NodeLabel } from './NodeLabel';

/**
 * 측정기 주입 — 상류 이슈 P10(KAN-080 S3).
 *
 * 글자 수로 세는 어림은 서체를 모른다. 서체를 아는 소비자(브라우저의 canvas · 서버의 글꼴 표)가 Provider 에 폭을 재는
 * 함수를 넘기면, 줄바꿈 · 말줄임 · 라벨 바탕 · 끝 라벨 자리가 그 값을 쓴다. 넘기지 않으면 지금 어림 그대로다.
 */

const guide: VisualizationStyleGuide = { name: 'measure-test', foundations: baseVisualizationFoundation };

function html(el: React.ReactElement, measureText?: TextMeasurer): string {
  return renderToStaticMarkup(
    <VisualizationStyleGuideProvider styleGuide={guide} fonts="none" measureText={measureText}>
      <svg>{el}</svg>
    </VisualizationStyleGuideProvider>,
  );
}

const textCount = (s: string) => (s.match(/<text\b/g) ?? []).length;
const rectWidths = (s: string) => [...s.matchAll(/<rect[^>]*width="([\d.]+)"/g)].map((m) => Number(m[1]));
const texts = (s: string) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);

/** 글자마다 20 — 어림(0.55em × 13 ≈ 7)보다 훨씬 넓게 재는 측정기. */
const wide: TextMeasurer = ({ text }) => Array.from(text).length * 20;
/** 무엇을 받았는지 모으는 측정기. */
function recording(): { calls: TextMeasureRequest[]; fn: TextMeasurer } {
  const calls: TextMeasureRequest[] = [];
  return { calls, fn: (req) => (calls.push(req), Array.from(req.text).length * 5) };
}

describe('NodeLabel — 주입한 측정기로 줄을 나누고 자른다', () => {
  const label = <NodeLabel x={0} y={50} width={200} title="Order Service Gateway" maxLines={5} />;

  it('측정기가 없으면 지금 어림 그대로 한 줄이다', () => {
    expect(textCount(html(label))).toBe(1);
  });

  it('넓게 재는 측정기를 주면 줄이 늘어난다', () => {
    expect(textCount(html(label, wide))).toBeGreaterThan(1);
  });

  it('말줄임도 측정기 값으로 자른다', () => {
    const t = <NodeLabel x={0} y={50} width={200} title="Order Service Gateway" mode="truncate" />;
    const [plain] = texts(html(t));
    const [measured] = texts(html(t, wide));
    expect(plain).toBe('Order Service Gateway');
    expect(measured!.endsWith('…')).toBe(true);
    // 192(폭 - 8) 안에 들어가는 글자 수: (글자 + 말줄임) × 20 ≤ 192 → 8글자
    expect(Array.from(measured!).length).toBeLessThanOrEqual(9);
  });

  it('측정기는 글자 크기 · 굵기 · 고정폭 여부를 받는다', () => {
    const r = recording();
    html(<NodeLabel x={0} y={50} width={200} title="결제 서비스" fontSize={14} fontWeight={600} />, r.fn);
    expect(r.calls.length).toBeGreaterThan(0);
    expect(r.calls[0]).toMatchObject({ fontSize: 14, fontWeight: 600, mono: false });
  });
});

describe('EdgeLabel — 바탕 폭이 측정기 값을 따른다', () => {
  it('측정기가 없으면 edgeLabelBox 어림 그대로다', () => {
    expect(rectWidths(html(<EdgeLabel x={50} y={50} label="주문 생성" />))).toEqual([edgeLabelBox('주문 생성').width]);
  });

  it('측정기 값 + 안쪽 여백이다', () => {
    const m: TextMeasurer = () => 100;
    expect(rectWidths(html(<EdgeLabel x={50} y={50} label="주문 생성" />, m))).toEqual([106]);
  });

  it('라틴만 있는 라벨은 고정폭으로, 한글이 있는 라벨은 제목 서체로 잰다 — 그리는 서체와 같다', () => {
    const r = recording();
    html(<EdgeLabel x={50} y={50} label="createOrder()" />, r.fn);
    html(<EdgeLabel x={50} y={50} label="주문 생성" />, r.fn);
    expect(r.calls.map((c) => [c.text, c.mono])).toEqual([
      ['createOrder()', true],
      ['주문 생성', false],
    ]);
  });
});

describe('Edge 끝 라벨 — 자리를 잡는 상자도 측정기 값을 쓴다', () => {
  const nodes = [
    { id: 'a', x: 20, y: 40, width: 80, height: 40 },
    { id: 'b', x: 300, y: 40, width: 80, height: 40 },
  ];
  const diagram = (
    <Canvas viewBox="0 0 400 120" width={400} height={120} data={{ nodes, edges: [] }}>
      <Edge from="a" to="b" toLabel="0..*" />
    </Canvas>
  );
  const labelX = (s: string) => Number(/<g data-bbangto-viz-edge-label[^>]*>\s*<rect x="([\d.-]+)"/.exec(s)?.[1]);

  it('측정기로 바탕이 넓어지면 끝 라벨이 노드에서 더 멀리 비킨다', () => {
    const plain = html(diagram);
    const measured = html(diagram, () => 60);
    expect(rectWidths(measured)).toContain(66);
    // 오른쪽 노드(b) 왼쪽 끝에 붙는 라벨 — 넓어진 만큼 왼쪽으로 간다
    expect(labelX(measured)).toBeLessThan(labelX(plain));
  });
});
