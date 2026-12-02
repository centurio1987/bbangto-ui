import { describe, it, expect } from 'vitest';
import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { VisualizationStyleGuideProvider } from '@centurio1987/bbangto-ui-visualization';
import { vizStyleGuideCatalog } from './index';

// KAN-080 S7 — Node wrapper 가 실 노드 밑에 장식을 깔면, 장식과 실 노드 사이에 바탕 받침을 둔다.
//
// 템플릿 · 분자는 노드 면을 반투명하게 칠하기도 한다(C4Box 의 c4 bgTint 는 알파 0.02~0.05, ArchiMate 는 fill-opacity).
// 그 위 글자색은 「캔버스 바탕 위에 그 면을 얹은 색」을 기준으로 정해져 있다. wrapper 가 실 노드 밑에 그림자 · 고스트 · 얼룩을
// 깔면 장식이 반투명한 면을 뚫고 비쳐 글자가 묻힌다 — colorful-flat 의 C4 상자에서 글자 대비가 12.7 에서 1.0 으로 떨어졌다.
// 받침(`data-viz-wrapper-underlay`)이 바탕색으로 같은 도형을 불투명하게 깔면 장식은 노드 밖으로 비어져 나온 곳만 보인다.

/** 실 노드보다 먼저 칠하지만 노드 면과 겹치지 않아 받침이 필요 없는 가이드. 이유를 적는다. */
const NO_OVERLAP: Record<string, string> = {
  'darkluxe-01': '장식이 노드 위 · 아래 7px 밖에 긋는 가로선 둘뿐이라 노드 면 안으로 들어오지 않는다',
};

type El = { tag: string; attrs: string; parents: El[]; order: number };

const PAINT = new Set(['rect', 'path', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'text', 'use', 'image']);
const NOT_DRAWN = new Set(['defs', 'pattern', 'filter', 'mask', 'clipPath', 'marker', 'symbol', 'style', 'linearGradient', 'radialGradient']);

/** 정적 마크업을 여는 태그 순서대로 펼친다. 조상 목록을 함께 들고 다닌다. */
function elements(html: string): El[] {
  const out: El[] = [];
  const stack: El[] = [];
  let order = 0;
  for (const m of html.matchAll(/<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/g)) {
    const [, close, tag, attrs, self] = m;
    if (close) {
      stack.pop();
      continue;
    }
    const el: El = { tag: tag!, attrs: attrs!, parents: [...stack], order: order++ };
    out.push(el);
    if (!self) stack.push(el);
  }
  return out;
}

const has = (el: El, attr: string) => new RegExp(`\\s${attr}(=|\\s|$)`).test(el.attrs);
const isNodeRoot = (el: El) => el.tag === 'g' && has(el, 'data-bbangto-viz-node');
const isDecoNode = (el: El) =>
  /\sdata-viz-wrapper-[\w-]+=/.test(el.attrs) || [el, ...el.parents].some((p) => /aria-hidden="true"/.test(p.attrs));
const drawn = (el: El) => PAINT.has(el.tag) && !el.parents.some((p) => NOT_DRAWN.has(p.tag));
const geometry = (el: El) =>
  [...el.attrs.matchAll(/\s(x|y|width|height|d|cx|cy|r|rx|ry|points|x1|y1|x2|y2)="([^"]*)"/g)].map((m) => `${m[1]}=${m[2]}`).join(' ');

describe('Node wrapper 의 바탕 받침', () => {
  const withNode = vizStyleGuideCatalog.filter((g) => g.wrapperComponents?.Node);

  it('NO_OVERLAP 은 Node wrapper 를 가진 가이드만 적는다', () => {
    for (const name of Object.keys(NO_OVERLAP)) expect(withNode.map((g) => g.name)).toContain(name);
  });

  it.each(withNode.map((g) => g.name))('%s', (name) => {
    const g = withNode.find((x) => x.name === name)!;
    const W = g.wrapperComponents!.Node as ComponentType<Record<string, unknown>>;
    const html = renderToStaticMarkup(
      createElement(
        VisualizationStyleGuideProvider,
        { styleGuide: g, fonts: 'none' } as never,
        createElement(
          'svg',
          null,
          createElement(W, { id: 'n', x: 10, y: 10, width: 80, height: 40, fill: 'transparent', style: { fillOpacity: 0.2 } }),
        ),
      ),
    );
    const els = elements(html);
    const real = els.filter((e) => isNodeRoot(e) && !isDecoNode(e)).at(-1);
    expect(real, '실 노드를 찾는다').toBeDefined();
    const inReal = (e: El) => e.parents.includes(real!);
    const before = els.filter((e) => e.order < real!.order && drawn(e));
    const underlays = els.filter((e) => isNodeRoot(e) && has(e, 'data-viz-wrapper-underlay'));

    if (NO_OVERLAP[name] !== undefined || before.length === 0) {
      // 밑에 까는 장식이 없으면 받침도 두지 않는다 — 노드 뒤의 그림(격자 · 경계 면)을 괜히 가리지 않는다.
      expect({ name, underlays: underlays.length }).toEqual({ name, underlays: 0 });
      return;
    }

    // 받침은 하나이고, 밑에 깐 장식이 모두 끝난 뒤 · 실 노드 앞에 온다.
    expect({ name, underlays: underlays.length }).toEqual({ name, underlays: 1 });
    const u = underlays[0]!;
    const decoBefore = before.filter((e) => !e.parents.includes(u));
    expect({ name, after: decoBefore.every((e) => e.order < u.order), beforeReal: u.order < real!.order }).toEqual({
      name,
      after: true,
      beforeReal: true,
    });

    // 바탕색으로 불투명하게 칠하고, 실 노드와 같은 도형이다.
    expect(u.attrs).toMatch(/fill-opacity:\s*1/);
    // 모티프 CSS 의 mix-blend-mode(riso-print 의 multiply)가 받침을 아래 장식과 섞지 못하게 따로 섞는다.
    expect(u.attrs).toMatch(/isolation:\s*isolate/);
    expect(u.attrs).toMatch(/aria-hidden="true"/);
    const uShape = els.find((e) => e.parents.includes(u) && drawn(e))!;
    const rShape = els.find((e) => inReal(e) && drawn(e))!;
    expect(uShape.attrs).toMatch(/fill:\s*var\(--bbangto-viz-canvas-bg\)/);
    expect({ name, tag: uShape.tag, geo: geometry(uShape) }).toEqual({ name, tag: rShape.tag, geo: geometry(rShape) });
  });
});
