import { describe, it, expect, vi, afterEach } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { RAW, CASES, EMBED_ONLY } from '../internal/testing/templateCases';
import { VisualizationStyleGuideProvider } from '../styleGuide/VisualizationStyleGuideProvider';
import type { VisualizationStyleGuide } from '../styleGuide/VisualizationStyleGuide';
import type { VizBox, VizBoxesFn } from '../atoms/Canvas';
import { baseVisualizationFoundation } from '../tokens/base';

/**
 * 템플릿 끼워 넣기 — 상류 이슈 P6(KAN-080 S8).
 *
 * 템플릿은 자기 Canvas(`<svg>`)를 그린다. 그래서 바깥 그림 안에 넣으면 svg 안의 svg 가 되고, 노드 위치 목록(registry)과
 * 화살촉 정의가 바깥과 갈려 바깥 Edge 로 템플릿 안 노드를 이을 수 없었다. 소비자(~/resume)는 그래서 템플릿을 거의 쓰지 않는다.
 *
 * 템플릿에 `as="group"` 을 주면 자기 svg 대신 x · y 로 옮긴 `<g>` 를 그리고, 바깥 Canvas 의 화살촉 정의를 쓴다. 노드와 선을
 * 그리는 템플릿은 정적 함수 `vizBoxes` 로 자기 상자(그룹 id)와 안 노드 상자(`그룹id/노드id`)를 바깥 registry 에 올린다.
 */

const SRC = join(__dirname, '..');
const TEMPLATES = readdirSync(join(SRC, 'templates'))
  .filter((f) => /^[A-Z]\w*\.tsx$/.test(f))
  .map((f) => f.replace(/\.tsx$/, ''))
  .sort();
/** 노드와 선을 그리는 템플릿 — Edge 를 그린다. */
const NODE_LINK = TEMPLATES.filter((t) => readFileSync(join(SRC, 'templates', `${t}.tsx`), 'utf8').includes("internal/parts/Edge'"));

/**
 * 끼워 넣으면 Canvas svg(`data-bbangto-viz-canvas`)는 바깥 하나만 남는다. 그림 안의 작은 svg 는 그대로 둔다 — 분자 · IconBadge 의
 * 24×24 아이콘 svg, 메타 프레임(Kruchten4Plus1View · ViewsAndBeyondFrame · ViewpointFrame)이 슬롯의 view 를 칸 크기로 줄이는 svg 다.
 * 끼워 넣기는 크기를 바꾸지 않으므로 크기를 바꾸려고 둔 이 svg 들은 남는다.
 */
const CANVAS_SVG = 'data-bbangto-viz-canvas="';

const caseOf = (t: string): React.ReactElement<Record<string, unknown>> | undefined => {
  const key = Object.keys(CASES).find((k) => k === t || k.startsWith(`${t} · `));
  return (key ? CASES[key] : EMBED_ONLY[t]) as React.ReactElement<Record<string, unknown>> | undefined;
};

const GROUP = { as: 'group', id: 't', x: 300, y: 200 } as const;
const embed = (t: string, extra: Record<string, unknown> = {}) => React.cloneElement(caseOf(t)!, { ...GROUP, ...extra });
const outer = (...children: React.ReactNode[]) =>
  React.createElement(RAW['Canvas']!, { viewBox: '0 0 4000 3000' }, ...children);
const vizBoxesOf = (t: string) =>
  (caseOf(t)!.type as unknown as { vizBoxes?: VizBoxesFn<Record<string, unknown>> }).vizBoxes;

function count(hay: string, needle: string): number {
  return hay.split(needle).length - 1;
}

/** console.warn · console.error 로 나온 말을 모은다. */
function quiet<T>(fn: () => T): { value: T; said: string[] } {
  const said: string[] = [];
  const w = vi.spyOn(console, 'warn').mockImplementation((...a: unknown[]) => void said.push(a.map(String).join(' ')));
  const e = vi.spyOn(console, 'error').mockImplementation((...a: unknown[]) => void said.push(a.map(String).join(' ')));
  try {
    return { value: fn(), said };
  } finally {
    w.mockRestore();
    e.mockRestore();
  }
}
afterEach(() => vi.restoreAllMocks());

/** 경로 `d` 의 마지막 점. */
function endOf(d: string): { x: number; y: number } {
  const n = (d.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
  return { x: n[n.length - 2]!, y: n[n.length - 1]! };
}
/** 점이 상자의 테두리 위에 있는가(안팎 2 까지). */
function onBorder(p: { x: number; y: number }, b: VizBox): boolean {
  const t = 2;
  const inside = p.x >= b.x - t && p.x <= b.x + b.width + t && p.y >= b.y - t && p.y <= b.y + b.height + t;
  const near = Math.min(Math.abs(p.x - b.x), Math.abs(p.x - b.x - b.width), Math.abs(p.y - b.y), Math.abs(p.y - b.y - b.height));
  return inside && near <= t;
}

describe('덮개 — 템플릿마다 재료가 있다', () => {
  it('templates 폴더의 템플릿 전부', () => {
    expect(TEMPLATES.filter((t) => !caseOf(t))).toEqual([]);
  });
  it('노드와 선을 그리는 템플릿은 36개다(전략의 진단)', () => {
    expect(NODE_LINK.length).toBe(36);
  });
});

describe('템플릿을 as="group" 으로 끼워 넣으면 svg 대신 <g> 하나를 그린다 (KAN-080 S8)', () => {
  it.each(TEMPLATES)('%s', (t) => {
    const { value: html, said } = quiet(() => renderToStaticMarkup(outer(embed(t))));
    const groups = [...html.matchAll(/<g\b[^>]*\bdata-bbangto-viz-group="t"[^>]*>/g)].map((m) => m[0]);
    expect({ t, canvas: count(html, CANVAS_SVG), groups: groups.length, said }).toEqual({ t, canvas: 1, groups: 1, said: [] });
    expect(groups[0]).toMatch(/transform="translate\(/);
  });
});

describe('노드와 선을 그리는 템플릿은 그룹과 안 노드 상자를 바깥 registry 에 올린다 (KAN-080 S8)', () => {
  /** 템플릿이 그린 Node 를 id 로 모은다 — 상자가 그린 자리와 맞는지 본다. */
  function drawnNodes(el: React.ReactElement): Map<string, VizBox> {
    const seen = new Map<string, VizBox>();
    const Rec = (p: Record<string, unknown>) => {
      if (typeof p['id'] === 'string' && !seen.has(p['id'] as string)) {
        seen.set(p['id'] as string, { id: p['id'] as string, x: p['x'] as number, y: p['y'] as number, width: p['width'] as number, height: p['height'] as number });
      }
      return React.createElement(RAW['Node']!, p);
    };
    const guide: VisualizationStyleGuide = { name: 'embed-record', foundations: baseVisualizationFoundation, wrapperComponents: { Node: Rec } };
    renderToStaticMarkup(
      React.createElement(VisualizationStyleGuideProvider, { styleGuide: guide, fonts: 'none' } as never, el),
    );
    return seen;
  }

  it.each(NODE_LINK)('%s', (t) => {
    const fn = vizBoxesOf(t);
    expect({ t, vizBoxes: typeof fn }).toEqual({ t, vizBoxes: 'function' });
    // 렌더 밖에서 부른다 — 템플릿 본체가 훅을 부르면 여기서 실패한다
    const { value: boxes, said } = quiet(() => fn!(embed(t).props as Record<string, unknown>, {}));
    const self = boxes.find((b) => b.id === 't');
    const inner = boxes.filter((b) => b.id.startsWith('t/'));
    expect({ t, self: !!self, inner: inner.length > 0, said }).toEqual({ t, self: true, inner: true, said: [] });
    // 그룹 상자는 x · y 에서 시작한다
    expect({ t, x: self!.x, y: self!.y }).toEqual({ t, x: 300, y: 200 });

    // 안 노드 상자는 템플릿이 Node 를 그린 자리를 그룹 자리만큼 옮긴 것이다(Node 로 그린 노드만 견준다)
    const drawn = drawnNodes(caseOf(t)!);
    const html = renderToStaticMarkup(outer(embed(t)));
    const shift = html.match(/data-bbangto-viz-group="t"[^>]*transform="translate\((-?[\d.]+)[ ,](-?[\d.]+)\)"/) ??
      html.match(/transform="translate\((-?[\d.]+)[ ,](-?[\d.]+)\)"[^>]*data-bbangto-viz-group="t"/);
    expect(shift).not.toBeNull();
    const [dx, dy] = [Number(shift![1]), Number(shift![2])];
    for (const b of inner) {
      const d = drawn.get(b.id.slice(2));
      if (!d) continue;
      expect({ t, id: b.id, x: b.x, y: b.y, w: b.width, h: b.height }).toEqual({ t, id: b.id, x: d.x + dx, y: d.y + dy, w: d.width, h: d.height });
    }

    // 바깥 Edge 가 그룹 자체와 안 노드 하나에 닿는다
    const target = inner[0]!;
    const { value: linked, said: said2 } = quiet(() =>
      renderToStaticMarkup(
        outer(
          React.createElement(RAW['Node']!, { id: 'o', x: 20, y: 20, width: 60, height: 40 }),
          embed(t),
          React.createElement(RAW['Edge']!, { id: 'to-group', from: 'o', to: 't', routing: 'straight' }),
          React.createElement(RAW['Edge']!, { id: 'to-inner', from: 'o', to: target.id, routing: 'straight' }),
        ),
      ),
    );
    expect({ t, said: said2 }).toEqual({ t, said: [] });
    for (const [edge, box] of [['to-group', self!], ['to-inner', target]] as const) {
      const d = linked.match(new RegExp(`data-bbangto-viz-edge-id="${edge}" d="([^"]*)"`))?.[1];
      expect({ t, edge, drawn: !!d }).toEqual({ t, edge, drawn: true });
      expect({ t, edge, end: endOf(d!), onBorder: onBorder(endOf(d!), box) }).toMatchObject({ t, edge, onBorder: true });
    }
  });

  it('다른 템플릿을 돌려주는 템플릿은 그 템플릿의 vizBoxes 를 따른다 — ZenUMLDiagram → SequenceDiagram', () => {
    const fn = vizBoxesOf('ZenUMLDiagram');
    expect(typeof fn).toBe('function');
    const ids = fn!(embed('ZenUMLDiagram').props as Record<string, unknown>, {}).map((b) => b.id);
    expect(ids).toEqual(['t', 't/u', 't/a']);
  });

  it('그룹 id 가 없으면 상자를 올리지 않고 알린다', () => {
    const t = 'Flowchart';
    const fn = vizBoxesOf(t);
    expect(typeof fn).toBe('function');
    const props = { ...(embed(t).props as Record<string, unknown>), id: undefined };
    const { value: boxes, said } = quiet(() => fn!(props, {}));
    expect(boxes).toEqual([]);
    expect(said.join('\n')).toMatch(/id/);
  });

  it('as 를 주지 않은 템플릿은 상자를 올리지 않는다 — 단독 그림은 예전처럼 바깥 registry 와 따로다', () => {
    const fn = vizBoxesOf('Flowchart');
    expect(typeof fn).toBe('function');
    expect(fn!({ ...(caseOf('Flowchart')!.props as Record<string, unknown>), id: 'f' }, {})).toEqual([]);
  });
});
