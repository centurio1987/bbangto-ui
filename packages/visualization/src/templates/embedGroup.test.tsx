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
/** Edge 를 그리는 템플릿. */
const USES_EDGE = TEMPLATES.filter((t) => readFileSync(join(SRC, 'templates', `${t}.tsx`), 'utf8').includes("internal/parts/Edge'"));

/**
 * Edge 를 그리지만 끼워 넣을 때 안 노드 상자를 올리지 않는 템플릿 — 이름 → 까닭. KAN-086 이 이 셋의 가지 선 · 입체 연결선을
 * 원형 Edge 로 바꾸면서 Edge 를 그리는 템플릿이 됐다. 그 전에는 path 를 손수 그려서 KAN-080 의 진단(36개)이 이 셋을 세지 않았다.
 * 셋 다 노드와 선을 그리므로 원래 이 규칙의 대상이지만, 안 노드 상자를 올리는 일은 KAN-086 의 범위가 아니라서 여기 적는다.
 * 상자를 올리게 되면 이 목록에서 뺀다 — 아래 덮개 시험이 vizBoxes 가 생긴 이름을 알려 준다.
 */
const NO_GROUP_BOXES: Record<string, string> = {
  SitemapTree: 'Canvas 에 노드 목록을 넘기지 않아 안 노드 상자가 없다',
  WorkBreakdownStructure: 'Canvas 에 노드 목록을 넘기지 않아 안 노드 상자가 없다',
  IsometricScene: '노드가 투영한 입체라 상자가 정해져 있지 않고, 본체가 훅(useVizFoundation)을 불러 렌더 밖에서 부를 수 없다',
};

/** 노드와 선을 그리는 템플릿 — Edge 를 그린다. */
const NODE_LINK = USES_EDGE.filter((t) => !(t in NO_GROUP_BOXES));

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
  it('NO_GROUP_BOXES 의 템플릿은 Edge 를 그리고 아직 vizBoxes 가 없다 — 목록이 낡지 않았다 (KAN-086)', () => {
    const stale = Object.keys(NO_GROUP_BOXES).filter((t) => !USES_EDGE.includes(t) || vizBoxesOf(t) !== undefined);
    expect(stale).toEqual([]);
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
    // 그룹 상자는 그린 것을 감싼다 — viewBox 여백이 들어가면 그룹으로 가는 선이 빈 곳에서 끝난다(검토 1번 의견)
    for (const b of inner) {
      expect({ t, id: b.id, inside: b.x >= self!.x && b.y >= self!.y && b.x + b.width <= self!.x + self!.width && b.y + b.height <= self!.y + self!.height }).toEqual({ t, id: b.id, inside: true });
    }
    const roomy = fn!(embed(t, { viewBox: '0 0 5000 4000' }).props as Record<string, unknown>, {}).find((b) => b.id === 't');
    const tight = fn!(embed(t, { viewBox: '0 0 10 10' }).props as Record<string, unknown>, {}).find((b) => b.id === 't');
    expect({ t, box: roomy }).toEqual({ t, box: tight });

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

  it('그룹 상자의 네 변은 그린 도형의 테두리다 — 노드만 있으면 노드들, 경계가 있으면 경계까지 감싼다', () => {
    const flow = vizBoxesOf('Flowchart')!(
      {
        as: 'group', id: 'g', x: 100, y: 50, viewBox: '0 0 560 220',
        data: {
          nodes: [
            { id: 'a', x: 40, y: 80, width: 140, height: 60, label: '가' },
            { id: 'b', x: 340, y: 70, width: 160, height: 80, label: '나' },
          ],
          edges: [],
        },
      },
      {},
    );
    expect(flow.find((b) => b.id === 'g')).toEqual({ id: 'g', x: 140, y: 120, width: 460, height: 80 });

    const c4 = vizBoxesOf('C4ContextDiagram')!(
      {
        as: 'group', id: 'g', x: 100, y: 50, viewBox: '0 0 900 700',
        data: {
          boundary: { x: 10, y: 20, width: 300, height: 200, label: '경계' },
          systems: [{ id: 's', x: 40, y: 60, width: 180, height: 100, name: '시스템' }],
          persons: [{ id: 'p', x: 400, y: 70, width: 120, height: 90, name: '사람' }],
        },
      },
      {},
    );
    expect(c4.find((b) => b.id === 'g')).toEqual({ id: 'g', x: 110, y: 70, width: 510, height: 200 });

    // 시퀀스 도식은 참여자 머리와 조각 상자를 감싼다
    const seq = vizBoxesOf('SequenceDiagram')!(
      {
        as: 'group', id: 'g', x: 0, y: 0, viewBox: '0 0 900 700',
        data: {
          participants: [{ id: 'a', x: 40, label: '가', width: 100 }, { id: 'b', x: 240, label: '나', width: 100 }],
          messages: [],
          fragments: [{ id: 'f', kind: 'alt', x: 20, y: 120, width: 400, height: 200 }],
        },
      },
      {},
    );
    expect(seq.find((b) => b.id === 'g')).toMatchObject({ x: 20, width: 400 });
  });

  it('그린 상자가 없으면 viewBox 가 그룹 상자다', () => {
    const boxes = vizBoxesOf('Flowchart')!({ as: 'group', id: 'g', x: 100, y: 50, viewBox: '0 0 560 220', data: { nodes: [], edges: [] } }, {});
    expect(boxes).toEqual([{ id: 'g', x: 100, y: 50, width: 560, height: 220 }]);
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
