import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { Canvas } from '../atoms/Canvas';
import { Edge } from '../atoms/Edge';
import { Node } from '../atoms/Node';
import { autoNodeSize } from '../geometry/nodeSize';
import type { NodeShape } from '../geometry/shapes';
import { AutoSizeNode } from './AutoSizeNode';

/**
 * 크기를 받지 않는 노드 — KAN-080 S4.
 *
 * `AutoSizeNode` 는 width · height 를 props 로 받지 않는다. 지금 Canvas registry 는 자식 props 의 x · y · width · height 만
 * 보므로 이런 노드를 못 찾고 Edge 가 「not found in registry」 경고를 낸다. Canvas 가 자식 타입의 정적 `vizBoxes` 로 상자를
 * 얻으면 Edge 가 닿는다.
 */

let warn: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
  warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
});
afterEach(() => warn.mockRestore());

const texts = (s: string) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
const notFound = () => warn.mock.calls.filter((c: unknown[]) => String(c[0]).includes('not found in registry'));

describe('Canvas 가 크기 노드의 상자를 registry 에 올린다', () => {
  it('Edge 가 경고 없이 두 크기 노드를 잇는다', () => {
    const html = renderToStaticMarkup(
      <Canvas viewBox="0 0 500 200" width={500} height={200}>
        <AutoSizeNode id="a" x={20} y={40} title="주문 서비스" />
        <AutoSizeNode id="b" x={300} y={40} title="결제 서비스 데이터베이스" shape="cylinder" />
        <Edge from="a" to="b" label="결제 요청" />
      </Canvas>,
    );
    expect(notFound()).toEqual([]);
    expect(html).toMatch(/<path[^>]*data-bbangto-viz-edge[^>]*d="M/);
  });

  it('data 로 받은 노드와 크기 노드를 함께 잇는다', () => {
    const nodes = [{ id: 'n', x: 20, y: 40, width: 100, height: 50 }];
    renderToStaticMarkup(
      <Canvas viewBox="0 0 500 200" width={500} height={200} data={{ nodes }}>
        <Node id="n" x={20} y={40} width={100} height={50} />
        <AutoSizeNode id="auto" x={300} y={40} title="결제" />
        <Edge from="n" to="auto" />
      </Canvas>,
    );
    expect(notFound()).toEqual([]);
  });

  it('선 끝이 크기 노드의 테두리에 닿는다 — 상자가 autoNodeSize 와 같다', () => {
    const size = autoNodeSize({ title: '결제' });
    const html = renderToStaticMarkup(
      <Canvas viewBox="0 0 500 200" width={500} height={200}>
        <AutoSizeNode id="a" x={20} y={40} title="결제" />
        <Edge from="a" to={{ x: 400, y: 40 + size.height / 2 }} routing="straight" />
      </Canvas>,
    );
    const d = /data-bbangto-viz-edge[^>]*d="M\s*([\d.]+)/.exec(html) ?? /d="M\s*([\d.]+)[^"]*"[^>]*data-bbangto-viz-edge/.exec(html);
    // 오른쪽 테두리(20 + 폭)에서 테두리 굵기의 절반만큼 바깥
    expect(Number(d![1])).toBeGreaterThanOrEqual(20 + size.width);
    expect(Number(d![1])).toBeLessThan(20 + size.width + 3);
  });

  it('id 가 없으면 상자를 올리지 않고 그리기만 한다', () => {
    const html = renderToStaticMarkup(
      <Canvas viewBox="0 0 200 100" width={200} height={100}>
        <AutoSizeNode x={20} y={20} title="이름 없음" />
      </Canvas>,
    );
    expect(texts(html)).toContain('이름 없음');
  });
});

describe('AutoSizeNode — 글자를 자르지 않는다', () => {
  const shapes: NodeShape[] = ['rect', 'rounded', 'stadium', 'ellipse', 'diamond', 'hexagon', 'cylinder', 'circle'];
  const title = '결제 서비스 데이터베이스 연동 모듈';

  it.each(shapes)('%s', (shape) => {
    const html = renderToStaticMarkup(
      <svg>
        <AutoSizeNode x={0} y={0} title={title} subtitle="PostgreSQL" shape={shape} maxWidth={180} />
      </svg>,
    );
    const shown = texts(html);
    expect({ shape, ellipsis: shown.some((t) => t.includes('…')) }).toEqual({ shape, ellipsis: false });
    expect(shown.slice(0, -1).join('').replace(/\s/g, '')).toBe(title.replace(/\s/g, ''));
    expect(shown.at(-1)).toBe('PostgreSQL');
  });
});
