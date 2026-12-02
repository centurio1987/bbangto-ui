import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync, readdirSync } from 'node:fs';
import { basename, join, relative } from 'node:path';
import { RAW, CASES } from '../internal/testing/templateCases';
import { VisualizationStyleGuideProvider } from '../styleGuide/VisualizationStyleGuideProvider';
import type { VisualizationStyleGuide } from '../styleGuide/VisualizationStyleGuide';
import { baseVisualizationFoundation } from '../tokens/base';

/**
 * 가이드 wrapper 경유 — 상류 이슈 P5(KAN-080 S5).
 *
 * 가이드가 `wrapperComponents` 에 등록한 wrapper(원형 둘레에 장식을 덧그리는 부품)는 소비자가 `useVizWrapperComponent`
 * 로 직접 찾아 쓸 때만 그려졌다. 템플릿 · 패턴 · 분자 · Edge 는 원형(atoms · molecules 의 공개 컴포넌트)을 import 해 바로
 * 그려 wrapper 를 건너뛰었다. 소비자(~/resume)가 템플릿 대신 atom 위에 자기 중간층을 짓는 까닭 하나다.
 *
 * 여기서는 원형마다 「이 이름의 wrapper 를 거쳤다」 표시를 남기는 wrapper 를 모든 원형 이름에 등록한 가이드로 그림을 그려,
 * 원형이 그려진 수와 wrapper 를 거친 수가 이름마다 같은지 본다. 원형이 그려진 수는 Provider 없이 그린 그림에서 원형의 뿌리
 * 표시(`MARK`)를 세어 얻는다. 두 수가 같으면 표시가 뿌리에만 하나씩 붙는다는 것도 함께 확인된다.
 */

const SRC = join(__dirname, '..');

/** atoms · molecules 가 내는 공개 컴포넌트 이름(값 export 중 PascalCase 인 것). */
function exportedComponents(): string[] {
  const names = new Set<string>();
  for (const idx of ['atoms/index.ts', 'molecules/index.ts']) {
    for (const m of readFileSync(join(SRC, idx), 'utf8').matchAll(/export\s+\{([^}]*)\}\s+from/g)) {
      for (const raw of m[1]!.split(',')) {
        const spec = raw.trim();
        if (!spec || spec.startsWith('type ')) continue;
        const name = spec.split(/\s+as\s+/).pop()!.trim();
        if (/^[A-Z](?=\w*[a-z])\w*$/.test(name)) names.add(name); // 컴포넌트(PascalCase)만 — 상수(RELATION_KINDS)는 뺀다
      }
    }
  }
  return [...names].sort();
}

/** wrapper 를 거치지 않아도 되는 원형 — 이름 → 이유. */
const EXCLUDED: Record<string, string> = {
  Canvas: '그림의 바탕(svg 뿌리)이다. 템플릿을 다른 그림에 끼워 넣는 일은 S8 · S9 가 다룬다',
  Markers: '화살촉 정의(<defs>)라 보이는 부품이 아니다',
};

const PRIMS = exportedComponents().filter((n) => !(n in EXCLUDED));

/** 원형 → 그 원형이 그림에 남기는 뿌리 표시(한 번 그리면 하나). 서버 렌더는 불리언 data 속성을 ="true" 로 쓴다. */
const MARK: Record<string, string | RegExp> = {
  ActorGlyph: 'data-bbangto-viz-actor="',
  AutoSizeNode: 'data-bbangto-viz-molecule="auto-size"',
  Axis: 'data-bbangto-viz-axis="',
  BandEdge: 'data-bbangto-viz-band-edge="',
  Boundary: 'data-bbangto-viz-boundary="',
  C4Box: 'data-bbangto-viz-c4-box="',
  CalloutLeader: 'data-viz-callout-leader="',
  ClassBox: 'data-bbangto-viz-class-box="',
  ContainerNode: 'data-bbangto-viz-molecule="container"',
  DatabaseNode: 'data-bbangto-viz-molecule="database"',
  DecisionNode: 'data-bbangto-viz-molecule="decision"',
  // ActorGlyph · Axis 의 선도 data-bbangto-viz-edge 를 단다 — Edge 의 선만 connector 부분이다
  Edge: 'data-bbangto-viz-edge="true" data-viz-part="connector"',
  EdgeLabel: 'data-bbangto-viz-edge-label="',
  EntityTable: 'data-bbangto-viz-entity-table="',
  ExternalNode: 'data-bbangto-viz-molecule="external"',
  GridLayer: 'data-bbangto-viz-grid="',
  IndexBadge: 'data-viz-index-badge="',
  IsoPrism: 'data-bbangto-viz-iso-prism="',
  Lane: 'data-bbangto-viz-lane="',
  LegendBlock: 'data-bbangto-viz-legend="',
  Lifeline: 'data-bbangto-viz-lifeline="',
  MilestoneMarker: 'data-viz-milestone-marker="',
  MockupNode: 'data-bbangto-viz-mockup-node="',
  Node: 'data-bbangto-viz-node="',
  NodeLabel: 'data-bbangto-viz-node-label="',
  PersonNode: 'data-bbangto-viz-molecule="person"',
  PictographUnit: 'data-viz-pictograph-unit="',
  ProcessNode: 'data-bbangto-viz-molecule="process"',
  ProportionBlock: 'data-viz-proportion-block="',
  PyramidLayer: 'data-viz-pyramid-layer="',
  QueueNode: 'data-bbangto-viz-molecule="queue"',
  RingSegment: 'data-viz-ring-segment="',
  StatCard: 'data-viz-stat-card="',
  StatNumber: 'data-viz-stat-number="',
  StateNode: 'data-bbangto-viz-state="',
  StepConnector: 'data-viz-step-connector="',
  Tag: 'data-bbangto-viz-tag="',
  VsDivider: 'data-viz-vs-divider="',
};

/**
 * 원형을 쓰지 않고 원형과 같은 뿌리 표시를 단 제 부품을 그리는 곳 — 파일 이름 → 원형 이름 · 그 부품의 표시 · 까닭.
 * 원형이 아니므로 wrapper 를 거칠 대상도 아니어서 셈에서 뺀다. 가이드 wrapper 가 닿지 않는 자리이므로 검토서에 적는다.
 */
const LOOKALIKE: Record<string, { name: string; mark: RegExp; why: string }[]> = {
  SitemapTree: [
    {
      name: 'Edge',
      mark: /<path data-bbangto-viz-edge="true" data-viz-part="connector" d="[^"]*" style="fill:none"><\/path>/,
      why: '가지 선을 path 로 직접 그린다',
    },
  ],
  WorkBreakdownStructure: [
    {
      name: 'Edge',
      mark: /<path data-bbangto-viz-edge="true" data-viz-part="connector" d="[^"]*" style="fill:none"><\/path>/,
      why: '가지 선을 path 로 직접 그린다',
    },
  ],
  UMLSequenceDiagram: [
    {
      name: 'Lifeline',
      mark: /data-bbangto-viz-lifeline="true" data-bbangto-viz-lifeline-id=/,
      why: '파일 안의 제 Lifeline 을 그린다. props(participant · lifelineHeight)가 원자 Lifeline 과 달라 원자 wrapper 에 넘길 수 없다',
    },
  ],
};


/** 원형을 그대로 그리고 둘레에 「이 이름의 wrapper 를 거쳤다」 표시만 남기는 wrapper. 원형 이름 전부에 등록한다. */
const wrappers = Object.fromEntries(
  PRIMS.map((name) => {
    const Raw = RAW[name]!;
    const W = (props: Record<string, unknown>) => (
      <g data-test-wrapped={name}>
        <Raw {...props} />
      </g>
    );
    W.displayName = `TestWrap(${name})`;
    return [name, W];
  }),
);

const guide: VisualizationStyleGuide = {
  name: 'wrapper-routing-test',
  foundations: baseVisualizationFoundation,
  wrapperComponents: wrappers,
};

function count(hay: string, needle: string | RegExp): number {
  if (typeof needle === 'string') return hay.split(needle).length - 1;
  return (hay.match(new RegExp(needle.source, 'g')) ?? []).length;
}

/** 원형 이름 → 그려진 수(0 은 뺀다). */
function tally(html: string, mark: (name: string) => string | RegExp): Record<string, number> {
  const out: Record<string, number> = {};
  for (const n of Object.keys(MARK)) {
    const c = count(html, mark(n));
    if (c > 0) out[n] = c;
  }
  return out;
}

const fileOf = (key: string) => key.split(' · ')[0]!;

function drawnBy(key: string): Record<string, number> {
  const html = renderToStaticMarkup(CASES[key]!);
  const drawn = tally(html, (n) => MARK[n]!);
  for (const { name, mark } of LOOKALIKE[fileOf(key)] ?? []) {
    drawn[name] = (drawn[name] ?? 0) - count(html, mark);
    if (drawn[name] === 0) delete drawn[name];
  }
  // 분자 · 원자 재료는 그 원형 자신을 원형 그대로 그린다 — 안에서 그린 것만 본다
  const self = fileOf(key);
  if (PRIMS.includes(self) && drawn[self]) {
    drawn[self] -= 1;
    if (drawn[self] === 0) delete drawn[self];
  }
  return drawn;
}

describe('템플릿 · 패턴 · 분자 · Edge 가 그리는 원형이 가이드 wrapper 를 거친다 (KAN-080 S5)', () => {
  it.each(Object.keys(CASES))('%s', (key) => {
    const drawn = drawnBy(key);
    // 재료가 원형을 하나도 그리지 않으면 이 시험은 아무것도 보지 않는다 — 재료를 고친다
    expect({ key, drawsSomething: Object.keys(drawn).length > 0 }).toEqual({ key, drawsSomething: true });
    const wrapped = renderToStaticMarkup(
      <VisualizationStyleGuideProvider styleGuide={guide} fonts="none">
        {CASES[key]}
      </VisualizationStyleGuideProvider>,
    );
    const through = tally(wrapped, (n) => `data-test-wrapped="${n}"`);
    expect({ key, through }).toEqual({ key, through: drawn });
  });
});

// ──────────────────────────────────────────────
// 덮개 — 원형을 그리는 파일은 모두 재료가 있고, 그 파일이 그리는 원형이 재료에서 다 나온다
// ──────────────────────────────────────────────
const DIRS = ['templates', 'patterns', 'molecules', 'atoms'] as const;

function sourceFiles(dir: string): string[] {
  return readdirSync(join(SRC, dir))
    .filter((f) => /\.tsx?$/.test(f) && !/\.(test|stories)\.tsx?$/.test(f) && f !== 'index.ts')
    .map((f) => join(SRC, dir, f));
}
const FILES = DIRS.flatMap(sourceFiles);
const JSX_OF = new RegExp(`<(${PRIMS.join('|')})\\b`, 'g');

/** 파일 이름 → 그 파일이 JSX 로 그리는 원형 이름. 파일 안에서 같은 이름으로 선언한 부품(원형이 아니다)은 뺀다. */
const DRAWS: Record<string, string[]> = {};
for (const f of FILES) {
  const src = readFileSync(f, 'utf8');
  const own = (n: string) => new RegExp(`(?:function|const|let|class)\\s+${n}\\b`).test(src);
  const names = [...new Set([...src.matchAll(JSX_OF)].map((m) => m[1]!))].filter((n) => !own(n)).sort();
  if (names.length) DRAWS[basename(f).replace(/\.tsx?$/, '')] = names;
}

describe('덮개 — 원형을 그리는 파일은 모두 재료가 있다', () => {
  it('LOOKALIKE 목록이 낡지 않았다 — 적은 곳마다 그 부품이 재료에서 나온다', () => {
    const stale = Object.entries(LOOKALIKE).flatMap(([file, items]) =>
      items
        .filter(({ mark }) => !Object.keys(CASES).some((k) => fileOf(k) === file && count(renderToStaticMarkup(CASES[k]!), mark) > 0))
        .map(({ name }) => `${file}: ${name}`),
    );
    expect(stale).toEqual([]);
  });

  it('그려지는 원형마다 뿌리 표시가 있다', () => {
    const drawnNames = new Set([...Object.values(DRAWS).flat(), ...Object.keys(CASES).map(fileOf).filter((n) => PRIMS.includes(n))]);
    expect([...drawnNames].filter((n) => !(n in MARK))).toEqual([]);
  });

  it('파일마다 그 파일이 그리는 원형이 재료에서 모두 나온다', () => {
    const gaps: string[] = [];
    for (const [file, names] of Object.entries(DRAWS)) {
      const keys = Object.keys(CASES).filter((k) => fileOf(k) === file);
      if (keys.length === 0) {
        gaps.push(`${file}: 재료 없음`);
        continue;
      }
      const seen = new Set(keys.flatMap((k) => Object.keys(drawnBy(k))));
      const missing = names.filter((n) => !seen.has(n));
      if (missing.length) gaps.push(`${file}: ${missing.join(', ')} 이(가) 재료에서 안 나온다`);
    }
    expect(gaps).toEqual([]);
  });
});

// ──────────────────────────────────────────────
// 정적 검사 — 템플릿 · 패턴 · 분자 · 원자는 원형을 atoms · molecules 에서 값으로 가져와 바로 그리지 않는다
// ──────────────────────────────────────────────
describe('정적 검사 — 원형을 직접 그리지 않는다', () => {
  const IMPORT = /import\s+(type\s+)?\{([^}]*)\}\s+from\s+'([^']+)'/g;

  it('원형 이름을 atoms · molecules 에서 값으로 가져오는 곳이 없다', () => {
    const hits: string[] = [];
    for (const file of FILES) {
      const dir = relative(SRC, file).split('/')[0]!;
      for (const m of readFileSync(file, 'utf8').matchAll(IMPORT)) {
        if (m[1]) continue; // import type { … }
        const from = m[3]!;
        const sameDir = (dir === 'atoms' || dir === 'molecules') && /^\.\/[A-Z]/.test(from);
        if (!sameDir && !/(^|\/)(atoms|molecules)(\/|$)/.test(from)) continue;
        for (const spec of m[2]!.split(',').map((s) => s.trim()).filter(Boolean)) {
          if (spec.startsWith('type ')) continue;
          const name = spec.split(/\s+as\s+/)[0]!.trim();
          if (PRIMS.includes(name)) hits.push(`${relative(SRC, file)}: ${name} ← '${from}'`);
        }
      }
    }
    expect(hits).toEqual([]);
  });
});
