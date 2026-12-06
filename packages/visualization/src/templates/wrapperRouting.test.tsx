import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync, readdirSync } from 'node:fs';
import { basename, join, relative } from 'node:path';
import { RAW, CASES } from '../internal/testing/templateCases';
import { VisualizationStyleGuideProvider } from '../styleGuide/VisualizationStyleGuideProvider';
import type { VisualizationStyleGuide } from '../styleGuide/VisualizationStyleGuide';
import { baseVisualizationFoundation } from '../tokens/base';
import { SitemapTree } from './SitemapTree';
import { WorkBreakdownStructure } from './WorkBreakdownStructure';
import { IsometricScene } from './IsometricScene';
import { UMLSequenceDiagram } from './UMLSequenceDiagram';
import { vvar } from '../tokens/contract';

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

// ──────────────────────────────────────────────
// 원형과 같은 표시를 원형 밖에서 달지 않는다 (KAN-086)
// ──────────────────────────────────────────────
/**
 * 연결선 표시(`data-viz-part="connector"`)와 생명선 표시(`data-bbangto-viz-lifeline`)는 원형 Edge · Lifeline 만 단다.
 * 템플릿이 이 표시를 단 선을 손수 그리면 원형이 아니라서 가이드 wrapper 를 거치지 않는데, 위 경유 시험은 표시를 세므로
 * 그 선을 원형으로 센다 — KAN-080 은 이런 곳을 예외 목록(LOOKALIKE)으로 셈에서 뺐다. 이 검사가 그런 곳을 아예 막으므로
 * 예외 목록은 없다. 계약 스타일시트의 `[data-viz-part="connector"]` 같은 선택자는 표시를 다는 곳이 아니라서 걸리지 않는다.
 */
const MARK_OWNER: { name: string; attr: RegExp; owner: string }[] = [
  { name: '연결선 표시', attr: /(?:^|\s)data-viz-part=(?:"connector"|\{\s*['"]connector['"]\s*\})/m, owner: 'atoms/Edge.tsx' },
  { name: '생명선 표시', attr: /(?:^|\s)data-bbangto-viz-lifeline(?=[\s=>/])/m, owner: 'atoms/Lifeline.tsx' },
];

function allSourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = join(dir, d.name);
    if (d.isDirectory()) return d.name === 'testing' ? [] : allSourceFiles(p);
    return /\.tsx?$/.test(d.name) && !/\.(test|stories)\.tsx?$/.test(d.name) ? [p] : [];
  });
}

describe('정적 검사 — 원형과 같은 표시를 원형 밖에서 달지 않는다 (KAN-086)', () => {
  it.each(MARK_OWNER)('$name 은 $owner 만 단다', ({ attr, owner }) => {
    const hits = allSourceFiles(SRC)
      .map((f) => relative(SRC, f))
      .filter((f) => f !== owner && attr.test(readFileSync(join(SRC, f), 'utf8')));
    expect(hits).toEqual([]);
  });

  it('검사가 원형 파일의 표시를 알아본다 — 정규식이 낡으면 위 검사가 늘 통과한다', () => {
    for (const { attr, owner } of MARK_OWNER) expect({ owner, found: attr.test(readFileSync(join(SRC, owner), 'utf8')) }).toEqual({ owner, found: true });
  });
});

// ──────────────────────────────────────────────
// Provider 없이 그린 연결선이 Edge 로 바꾸기 전과 같다 (KAN-086)
// ──────────────────────────────────────────────
/**
 * 가지 선 · 입체 연결선을 원형 Edge 로 바꿔도, 가이드에 Edge wrapper 가 없으면 그림이 그대로여야 한다. 아래 기대값은
 * 바꾸기 전 코드(손수 그린 path)가 낸 연결선 마크업을 그대로 옮긴 것이다(2026-12-06, KAN-086 S1).
 *
 * 비교는 경로를 점 목록으로 읽어 이어지는 같은 점을 하나로 접은 뒤에 한다. 자식이 부모 바로 밑에 있으면 바꾸기 전 경로는
 * 꺾는 두 점이 같아 `L 70 225 L 70 225` 처럼 같은 점을 두 번 지나는데, Edge 는 그 점을 접는다(`geometry/routing.ts`
 * buildPath). 길이가 0 인 마디가 빠질 뿐 선 모양은 같다 — 그 경우는 아래 따로 보인다.
 */
const TREE = {
  root: {
    id: 'r',
    label: 'Home',
    children: [
      { id: 'a', label: 'About', children: [{ id: 'a1', label: 'Team' }] },
      { id: 'b', label: 'Blog' },
      { id: 'c', label: 'Shop', children: [{ id: 'c1', label: 'Cart' }, { id: 'c2', label: 'Pay' }] },
    ],
  },
};
const ISO = {
  cells: [
    { id: 'a', x: 0, y: 0, label: 'A' },
    { id: 'b', x: 2, y: 0, label: 'B' },
    { id: 'c', x: 2, y: 2, label: 'C' },
    { id: 'd', x: 0, y: 2, label: 'D' },
  ],
  // a→b 는 한 축 위라 꺾는 점이 끝점과 같아 두 점짜리 직선이 된다
  links: [{ from: 'a', to: 'b' }, { from: 'a', to: 'c' }, { from: 'a', to: 'c', order: 'yx' as const }, { from: 'b', to: 'd' }],
};

const BEFORE: Record<string, string[]> = {
  SitemapTree: [
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" d=\"M 70 180 L 70 225 L 70 225 L 70 270\" style=\"fill:none\"></path>",
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" d=\"M 278.33333333333337 50 L 278.33333333333337 95 L 70 95 L 70 140\" style=\"fill:none\"></path>",
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" d=\"M 278.33333333333337 50 L 278.33333333333337 95 L 236.66666666666666 95 L 236.66666666666666 140\" style=\"fill:none\"></path>",
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" d=\"M 486.6666666666667 180 L 486.6666666666667 225 L 403.3333333333333 225 L 403.3333333333333 270\" style=\"fill:none\"></path>",
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" d=\"M 486.6666666666667 180 L 486.6666666666667 225 L 570 225 L 570 270\" style=\"fill:none\"></path>",
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" d=\"M 278.33333333333337 50 L 278.33333333333337 95 L 486.6666666666667 95 L 486.6666666666667 140\" style=\"fill:none\"></path>",
  ],
  WorkBreakdownStructure: [
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" d=\"M 74 184 L 74 226 L 74 226 L 74 268\" style=\"fill:none\"></path>",
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" d=\"M 270.6666666666667 56 L 270.6666666666667 98 L 74 98 L 74 140\" style=\"fill:none\"></path>",
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" d=\"M 270.6666666666667 56 L 270.6666666666667 98 L 231.33333333333331 98 L 231.33333333333331 140\" style=\"fill:none\"></path>",
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" d=\"M 467.33333333333337 184 L 467.33333333333337 226 L 388.66666666666663 226 L 388.66666666666663 268\" style=\"fill:none\"></path>",
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" d=\"M 467.33333333333337 184 L 467.33333333333337 226 L 546 226 L 546 268\" style=\"fill:none\"></path>",
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" d=\"M 270.6666666666667 56 L 270.6666666666667 98 L 467.33333333333337 98 L 467.33333333333337 140\" style=\"fill:none\"></path>",
  ],
  IsometricScene: [
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" data-bbangto-viz-edge-id=\"a-b\" d=\"M 231.4345541763852 137 L 380.39092362730867 223\" style=\"fill:none\"></path>",
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" data-bbangto-viz-edge-id=\"a-c\" d=\"M 231.4345541763852 137 L 380.39092362730867 223 L 231.4345541763852 309\" style=\"fill:none\"></path>",
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" data-bbangto-viz-edge-id=\"a-c\" d=\"M 231.4345541763852 137 L 82.47818472546172 223 L 231.4345541763852 309\" style=\"fill:none\"></path>",
    "<path data-bbangto-viz-edge=\"true\" data-viz-part=\"connector\" data-bbangto-viz-edge-id=\"b-d\" d=\"M 380.39092362730867 223 L 231.4345541763852 137 L 82.47818472546172 223\" style=\"fill:none\"></path>",
  ],
};

const CONNECTOR = /<path data-bbangto-viz-edge="true" data-viz-part="connector"[^>]*><\/path>/g;

/** 경로의 점을 읽어 이어지는 같은 점을 접는다. 경로 밖 마크업은 그대로 둔다. */
function folded(markup: string): string {
  return markup.replace(/ d="([^"]*)"/, (_, d: string) => {
    const pts = [...d.matchAll(/[ML] (-?[\d.e-]+) (-?[\d.e-]+)/g)].map((m) => `${m[1]} ${m[2]}`);
    const kept = pts.filter((p, i) => i === 0 || p !== pts[i - 1]);
    return ` d="${kept.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p}`).join(' ')}"`;
  });
}

const DRAW: Record<string, () => string> = {
  SitemapTree: () => renderToStaticMarkup(<SitemapTree data={TREE} />),
  WorkBreakdownStructure: () => renderToStaticMarkup(<WorkBreakdownStructure data={TREE} />),
  IsometricScene: () => renderToStaticMarkup(<IsometricScene data={ISO} />),
};

describe('Provider 없이 그린 연결선이 Edge 로 바꾸기 전과 같다 (KAN-086)', () => {
  it.each(Object.keys(BEFORE))('%s', (name) => {
    const now = (DRAW[name]!().match(CONNECTOR) ?? []).map(folded);
    expect(now).toEqual(BEFORE[name]!.map(folded));
  });

  it('부모 바로 밑 자식의 가지 선은 같은 점을 두 번 지나지 않는 세로 직선이다', () => {
    for (const name of ['SitemapTree', 'WorkBreakdownStructure']) {
      const paths = (DRAW[name]!().match(CONNECTOR) ?? []).map((m) => [...m.match(/ d="([^"]*)"/)![1]!.matchAll(/[ML] (\S+) (\S+)/g)].map((p) => `${p[1]} ${p[2]}`));
      // 모든 점의 x 가 같은 경로 — 재료 TREE 의 a → a1
      const straight = paths.find((pts) => new Set(pts.map((p) => p.split(' ')[0])).size === 1);
      expect({ name, found: straight !== undefined }).toEqual({ name, found: true });
      const repeated = straight!.filter((p, i) => i > 0 && p === straight![i - 1]);
      expect({ name, repeated }).toEqual({ name, repeated: [] });
    }
  });
});

// ──────────────────────────────────────────────
// UMLSequenceDiagram 생명선을 원형 Lifeline 으로 — 지키는 것과 바뀌는 것 (KAN-086)
// ──────────────────────────────────────────────
/**
 * 파일 안의 제 Lifeline 함수를 원형 Lifeline(대리 부품)으로 바꾼다. 그림에서 지키는 것은 머리 상자 위치 · 크기, 점선의 위치 ·
 * 끝, 이름 글자, 세 색(머리 면 · 테두리 · 이름)이다. 바뀌는 것은 계획 승인 때 받아들인 셋이다(정할 것 2) — 머리 모서리가 각지고
 * (지금 rx 4), 이름이 제목 글꼴로 나오고, 이름이 머리 가운데에 맞춰진다(지금은 글자 바닥을 가운데보다 5 아래에 둔다).
 *
 * 참가자 넷은 색 규칙의 네 경우다 — 면 · 테두리를 안 줌 / 테두리만 / 면만 / 둘 다. 면을 주면 이름은 테두리 색이다.
 */
const SEQ = {
  participants: [
    { id: 'p0', x: 20, width: 90, name: 'Plain' },
    { id: 'p1', x: 140, width: 100, name: 'Stroke', stroke: '#2a4a8a' },
    { id: 'p2', x: 270, width: 80, name: 'Fill', fill: '#e8f0ff' },
    { id: 'p3', x: 380, width: 110, name: 'Both', fill: '#fff1d6', stroke: '#8a5a00' },
  ],
  messages: [{ id: 'm1', from: 'p0', to: 'p3', y: 120, label: 'call' }],
};
const SEQ_HEIGHT = 240;

/** 태그 하나의 속성 → 값. style 은 낱낱이 펼쳐 `style:<속성>` 으로 넣는다. */
function attrsOf(tag: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of tag.matchAll(/([\w:-]+)="([^"]*)"/g)) {
    if (m[1] === 'style') {
      for (const decl of m[2]!.split(';').filter(Boolean)) {
        const i = decl.indexOf(':');
        out[`style:${decl.slice(0, i).trim()}`] = decl.slice(i + 1).trim();
      }
    } else out[m[1]!] = m[2]!;
  }
  return out;
}

/** 생명선마다 머리 상자 · 점선 · 이름의 속성. */
function lifelines(html: string) {
  return [...html.matchAll(/<g data-bbangto-viz-lifeline="true"[^>]*>(.*?)<\/g>/g)].map((g) => {
    const id = /data-bbangto-viz-lifeline-id="([^"]*)"/.exec(g[0])![1]!;
    const rect = attrsOf(/<rect[^>]*>/.exec(g[1]!)![0]);
    const line = attrsOf(/<line[^>]*>/.exec(g[1]!)![0]);
    const textTag = /<text[^>]*>([^<]*)<\/text>/.exec(g[1]!)!;
    const text: Record<string, string> = { ...attrsOf(textTag[0]), content: textTag[1]! };
    return { id, rect, line, text };
  });
}

describe('UMLSequenceDiagram 생명선 — 원형 Lifeline 으로 바꿔도 지키는 것 (KAN-086)', () => {
  const drawn = lifelines(renderToStaticMarkup(<UMLSequenceDiagram data={SEQ} lifelineHeight={SEQ_HEIGHT} />));
  const edge = vvar('edge', 'stroke');

  it('참가자마다 생명선 하나 · 참가자 id 표시', () => {
    expect(drawn.map((l) => l.id)).toEqual(SEQ.participants.map((p) => p.id));
  });

  it.each(SEQ.participants)('$id — 머리 상자 · 점선 · 이름 · 세 색', (p) => {
    const l = drawn.find((d) => d.id === p.id)!;
    const cx = String(p.x + p.width / 2);
    const headStroke = p.stroke ?? edge;
    expect({
      rect: [l.rect.x, l.rect.y, l.rect.width, l.rect.height, l.rect['style:fill'], l.rect['style:stroke'], l.rect['style:stroke-width']],
      line: [l.line.x1, l.line.y1, l.line.x2, l.line.y2, l.line['style:stroke'], l.line['style:stroke-width'], l.line['style:stroke-dasharray']],
      text: [l.text.x, l.text.content, l.text['text-anchor'], l.text['font-size'], l.text['style:fill']],
    }).toEqual({
      rect: [String(p.x), '10', String(p.width), '40', p.fill ?? vvar('canvas', 'bg'), headStroke, '1.5'],
      // 점선은 머리 바닥(10 + 40)에서 lifelineHeight 만큼 — 메시지 y 와 그림 크기(viewBox)가 이 값을 기준으로 정해졌다
      line: [cx, '50', cx, String(50 + SEQ_HEIGHT), headStroke, '1.5', '6 4'],
      text: [cx, p.name, 'middle', '12', p.fill === undefined ? vvar('on', 'canvas', 'bg') : headStroke],
    });
  });
});

describe('UMLSequenceDiagram 생명선 — 원형 Lifeline 으로 바뀌는 셋 (KAN-086 정할 것 2)', () => {
  const drawn = lifelines(renderToStaticMarkup(<UMLSequenceDiagram data={SEQ} lifelineHeight={SEQ_HEIGHT} />));

  it('머리 모서리가 각지고, 이름이 제목 글꼴로 머리 가운데에 맞춰진다 — SequenceDiagram 생명선과 같은 모양', () => {
    expect(drawn.map((l) => ({ id: l.id, rx: l.rect.rx, font: l.text['font-family'], y: l.text.y, baseline: l.text['dominant-baseline'] }))).toEqual(
      SEQ.participants.map((p) => ({ id: p.id, rx: undefined, font: vvar('typography', 'titleFont'), y: '30', baseline: 'central' })),
    );
  });
});
