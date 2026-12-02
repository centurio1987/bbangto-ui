import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync, readdirSync } from 'node:fs';
import { basename, join, relative } from 'node:path';
import * as Viz from '../index';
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

const RAW = Viz as unknown as Record<string, React.ComponentType<Record<string, unknown>>>;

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

const el = (name: string, props: Record<string, unknown> = {}) => React.createElement(RAW[name]!, props);
/** 분자 · 원자를 그대로 그릴 때 둘레에 두는 바탕. Canvas 는 wrapper 대상이 아니다. */
const onCanvas = (child: React.ReactElement) => el('Canvas', { viewBox: '0 0 640 360', children: child });

const A = { width: 120, height: 60 };

/**
 * 재료 — 「파일 이름」 또는 「파일 이름 · 갈래」 → 그릴 요소. 데이터는 파일이 그리는 원형이 하나 이상씩 나올 만큼만 둔다.
 * 범례(LegendBlock)는 관계 종류가 둘 이상일 때 나오므로 관계를 두 종류 둔다. 파일 이름이 원형 이름이면(분자 · Edge) 그
 * 원형 자신은 이 시험이 원형 그대로 그리므로 셈에서 뺀다.
 */
const CASES: Record<string, React.ReactElement> = {
  // ── 템플릿: 도식 ──
  ActivityDiagram: el('ActivityDiagram', {
    data: {
      lanes: [{ id: 'l', label: 'Lane', x: 0, y: 0, width: 600, height: 200 }],
      nodes: [
        { id: 'a', kind: 'action', label: 'Aa', x: 40, y: 40 },
        { id: 'b', kind: 'action', label: 'Bb', x: 320, y: 40 },
      ],
      edges: [{ from: 'a', to: 'b', label: 'go' }],
    },
  }),
  ArchiMateDiagram: el('ArchiMateDiagram', {
    layer: 'business',
    data: {
      elements: [
        { id: 'a', x: 40, y: 40, ...A, name: 'Aa', kind: 'actor' },
        { id: 'b', x: 320, y: 40, ...A, name: 'Bb' },
      ],
      relationships: [{ id: 'r', from: 'a', to: 'b' }],
    },
  }),
  ArchiMateViewpointDiagram: el('ArchiMateViewpointDiagram', {
    viewpoint: 'motivation',
    data: {
      elements: [
        { id: 'a', x: 40, y: 40, ...A, name: 'Aa', kind: 'stakeholder' },
        { id: 'b', x: 320, y: 40, ...A, name: 'Bb' },
      ],
      relationships: [{ id: 'r', from: 'a', to: 'b' }],
    },
  }),
  ArchitectureDiagram: el('ArchitectureDiagram', {
    data: {
      groups: [{ x: 20, y: 20, width: 560, height: 120, label: 'VPC' }],
      services: [
        { id: 'a', x: 40, y: 40, ...A, label: 'Aa' },
        { id: 'b', x: 320, y: 40, ...A, label: 'Bb' },
        { id: 'c', x: 40, y: 200, ...A, label: 'Cc' },
      ],
      edges: [
        { id: 'e1', from: 'a', to: 'b', label: 'call', kind: 'call' },
        { id: 'e2', from: 'a', to: 'c', kind: 'dataFlow' },
      ],
    },
  }),
  BlockDiagram: el('BlockDiagram', {
    data: {
      nodes: [
        { id: 'a', x: 40, y: 40, ...A, label: 'Aa' },
        { id: 'b', x: 320, y: 40, ...A, label: 'Bb' },
      ],
      edges: [{ id: 'e1', from: 'a', to: 'b', label: 'x' }],
    },
  }),
  BPMNCollaborationDiagram: el('BPMNCollaborationDiagram', {
    data: {
      pools: [
        { id: 'p1', x: 0, y: 0, width: 640, height: 160, label: 'P1' },
        { id: 'p2', x: 0, y: 220, width: 640, height: 160, label: 'P2' },
      ],
      tasks: [
        { id: 't1', x: 120, y: 50, ...A, label: 'Aa' },
        { id: 't2', x: 400, y: 50, ...A, label: 'Bb' },
        { id: 't3', x: 120, y: 270, ...A, label: 'Cc' },
      ],
      sequenceFlows: [{ id: 'f1', from: 't1', to: 't2', label: 'seq' }],
      messageFlows: [{ id: 'm1', from: 't1', to: 't3', label: 'msg' }],
    },
  }),
  BPMNDiagram: el('BPMNDiagram', {
    data: {
      lanes: [{ x: 0, y: 0, width: 600, height: 160, label: 'Lane' }],
      tasks: [
        { id: 't1', x: 60, y: 40, ...A, label: 'Aa' },
        { id: 't2', x: 320, y: 40, ...A, label: 'Bb' },
      ],
      flows: [{ id: 'f1', from: 't1', to: 't2', label: 'f' }],
    },
  }),
  C4CodeDiagram: el('C4CodeDiagram', {
    data: {
      elements: [
        { id: 'a', x: 40, y: 40, ...A, name: 'Aa', kind: 'class' },
        { id: 'b', x: 320, y: 40, ...A, name: 'Bb', kind: 'entity' },
        { id: 'c', x: 40, y: 200, ...A, name: 'Cc', kind: 'class' },
      ],
      relationships: [
        { id: 'r1', from: 'a', to: 'b', label: 'uses', technology: 'SQL', kind: 'dependency' },
        { id: 'r2', from: 'c', to: 'a', kind: 'inheritance' },
      ],
    },
  }),
  C4ComponentDiagram: el('C4ComponentDiagram', {
    data: {
      containerBoundary: { x: 10, y: 10, width: 600, height: 300, label: 'API' },
      components: [
        { id: 'a', x: 40, y: 40, ...A, name: 'Aa' },
        { id: 'b', x: 320, y: 40, ...A, name: 'Bb' },
        { id: 'c', x: 40, y: 200, ...A, name: 'Cc' },
      ],
      relationships: [
        { id: 'r1', from: 'a', to: 'b', label: 'uses', technology: 'HTTP', kind: 'call' },
        { id: 'r2', from: 'a', to: 'c', kind: 'dataFlow' },
      ],
    },
  }),
  C4ContainerDiagram: el('C4ContainerDiagram', {
    data: {
      systemBoundary: { x: 10, y: 10, width: 600, height: 300, label: 'System' },
      external: [
        { id: 'u', x: 40, y: 380, ...A, name: 'User' },
        { id: 'x', x: 320, y: 380, ...A, name: 'Ext', external: true },
      ],
      containers: [
        { id: 'a', x: 40, y: 40, ...A, name: 'Aa' },
        { id: 'b', x: 320, y: 40, ...A, name: 'Bb', shape: 'database' },
        { id: 'q', x: 320, y: 200, ...A, name: 'Qq', shape: 'queue' },
      ],
      relationships: [
        { id: 'r1', from: 'a', to: 'b', label: 'reads', technology: 'SQL', kind: 'call' },
        { id: 'r2', from: 'a', to: 'q', kind: 'dataFlow' },
      ],
    },
  }),
  C4ContextDiagram: el('C4ContextDiagram', {
    data: {
      boundary: { x: 10, y: 10, width: 600, height: 200, label: 'Enterprise' },
      persons: [
        { id: 'u', x: 40, y: 260, ...A, name: 'User' },
        { id: 'x', x: 320, y: 260, ...A, name: 'Ext', external: true },
      ],
      systems: [
        { id: 'a', x: 40, y: 40, ...A, name: 'Aa' },
        { id: 'b', x: 320, y: 40, ...A, name: 'Bb' },
      ],
      relationships: [
        { id: 'r1', from: 'a', to: 'b', label: 'uses', technology: 'HTTP', kind: 'call' },
        { id: 'r2', from: 'u', to: 'a', kind: 'dataFlow' },
      ],
    },
  }),
  C4DeploymentDiagram: el('C4DeploymentDiagram', {
    data: {
      nodes: [{ id: 'host', x: 10, y: 10, width: 600, height: 300, name: 'Host' }],
      containers: [
        { id: 'a', node: 'host', x: 30, y: 50, width: 120, height: 60, name: 'Aa' },
        { id: 'b', node: 'host', x: 400, y: 50, width: 120, height: 60, name: 'Bb' },
        { id: 'c', node: 'host', x: 30, y: 200, width: 120, height: 60, name: 'Cc' },
      ],
      relationships: [
        { id: 'r1', from: 'a', to: 'b', label: 'uses', technology: 'HTTP', kind: 'call' },
        { id: 'r2', from: 'a', to: 'c', kind: 'dataFlow' },
      ],
    },
  }),
  C4DynamicDiagram: el('C4DynamicDiagram', {
    data: {
      boundary: { x: 10, y: 10, width: 600, height: 200, label: 'System' },
      elements: [
        { id: 'u', x: 40, y: 260, ...A, name: 'User', person: true },
        { id: 'a', x: 40, y: 40, ...A, name: 'Aa' },
        { id: 'x', x: 320, y: 40, ...A, name: 'Ext', external: true },
      ],
      steps: [{ id: 's1', from: 'u', to: 'a', order: 1, label: 'step' }],
    },
  }),
  C4SystemLandscapeDiagram: el('C4SystemLandscapeDiagram', {
    data: {
      boundaries: [{ x: 10, y: 10, width: 600, height: 200, label: 'Enterprise' }],
      people: [
        { id: 'u', x: 40, y: 260, ...A, name: 'User' },
        { id: 'v', x: 200, y: 260, ...A, name: 'Partner', external: true },
      ],
      systems: [
        { id: 'a', x: 40, y: 40, ...A, name: 'Aa' },
        { id: 'b', x: 320, y: 40, ...A, name: 'Bb', external: true },
      ],
      relationships: [
        { id: 'r1', from: 'a', to: 'b', label: 'uses', technology: 'HTTP', kind: 'call' },
        { id: 'r2', from: 'u', to: 'a', kind: 'dataFlow' },
      ],
    },
  }),
  ClassDiagram: el('ClassDiagram', {
    data: {
      classes: [
        { id: 'a', x: 40, y: 40, width: 140, height: 90, name: 'Aa', stereotype: 'entity' },
        { id: 'b', x: 360, y: 40, width: 140, height: 90, name: 'Bb' },
      ],
      relationships: [{ id: 'r1', from: 'a', to: 'b', kind: 'association', label: 'has', fromLabel: '1', toLabel: '*' }],
    },
  }),
  CommunicationDiagram: el('CommunicationDiagram', {
    data: {
      objects: [
        { id: 'a', x: 20, y: 40, width: 140, height: 50, classifier: 'A' },
        { id: 'b', x: 360, y: 40, width: 140, height: 50, classifier: 'B' },
      ],
      links: [{ id: 'l1', from: 'a', to: 'b', messages: [{ order: '1', label: 'call' }] }],
    },
  }),
  ConceptMap: el('ConceptMap', {
    data: {
      nodes: [
        { id: 'a', label: 'Aa', x: 40, y: 40 },
        { id: 'b', label: 'Bb', x: 320, y: 40 },
      ],
      links: [{ from: 'a', to: 'b', label: 'is' }],
    },
  }),
  DataFlowDiagram: el('DataFlowDiagram', {
    data: {
      boundaries: [{ id: 'z', label: 'Trust', x: 10, y: 10, width: 600, height: 200 }],
      nodes: [
        { id: 'a', label: 'Aa', kind: 'external', x: 40, y: 40 },
        { id: 'b', label: 'Bb', kind: 'process', x: 320, y: 40 },
      ],
      flows: [{ from: 'a', to: 'b', label: 'data' }],
    },
  }),
  DataLineage: el('DataLineage', {
    data: {
      nodes: [
        { id: 'a', label: 'Aa', x: 40, y: 40 },
        { id: 'b', label: 'Bb', x: 320, y: 40 },
      ],
      edges: [{ from: 'a', to: 'b', label: 'etl' }],
    },
  }),
  DMNDiagram: el('DMNDiagram', {
    data: {
      nodes: [
        { id: 'a', kind: 'decision', label: 'Aa', x: 40, y: 40, ...A },
        { id: 'b', kind: 'inputData', label: 'Bb', x: 320, y: 40, ...A },
      ],
      requirements: [{ id: 'r', from: 'b', to: 'a' }],
    },
  }),
  ERDiagram: el('ERDiagram', {
    data: {
      entities: [
        { id: 'a', x: 40, y: 40, width: 140, name: 'Aa' },
        { id: 'b', x: 360, y: 40, width: 140, name: 'Bb' },
      ],
      relationships: [{ id: 'r1', from: 'a', to: 'b', label: 'owns' }],
    },
  }),
  Flowchart: el('Flowchart', {
    showGrid: true,
    data: {
      nodes: [
        { id: 'a', x: 40, y: 40, ...A, label: 'Aa', shape: 'diamond' },
        { id: 'b', x: 320, y: 40, ...A, label: 'Bb' },
      ],
      edges: [{ id: 'e1', from: 'a', to: 'b', label: 'yes' }],
    },
  }),
  KanbanBoard: el('KanbanBoard', {
    data: {
      columns: [{ id: 'c', x: 20, y: 20, width: 200, height: 300, title: 'Todo' }],
      cards: [{ id: 'k', x: 30, y: 70, width: 180, height: 50, label: 'Card' }],
    },
  }),
  Mindmap: el('Mindmap', {
    data: {
      nodes: [
        { id: 'a', x: 200, y: 100, ...A, label: 'Aa', level: 0 },
        { id: 'b', x: 400, y: 40, ...A, label: 'Bb', level: 1 },
      ],
      edges: [{ id: 'e', from: 'a', to: 'b' }],
    },
  }),
  NetworkGraph: el('NetworkGraph', {
    data: {
      nodes: [
        { id: 'a', label: 'Aa', x: 80, y: 80, hub: true },
        { id: 'b', label: 'Bb', x: 300, y: 80 },
      ],
      edges: [{ from: 'a', to: 'b' }],
    },
  }),
  NetworkTopology: el('NetworkTopology', {
    data: {
      zones: [],
      nodes: [
        { id: 'a', x: 40, y: 40, label: 'Aa' },
        { id: 'b', x: 320, y: 40, label: 'Bb' },
        { id: 'c', x: 40, y: 200, label: 'Cc' },
      ],
      links: [
        { from: 'a', to: 'b', label: 'eth0', kind: 'network' },
        { from: 'a', to: 'c', kind: 'dataFlow' },
      ],
    },
  }),
  ObjectDiagram: el('ObjectDiagram', {
    data: {
      objects: [
        { id: 'a', x: 20, y: 20, width: 140, height: 70, name: 'a', classifier: 'A' },
        { id: 'b', x: 360, y: 20, width: 140, height: 70, name: 'b', classifier: 'B' },
      ],
      links: [{ id: 'l1', from: 'a', to: 'b', label: 'knows', fromLabel: '1', toLabel: '*' }],
    },
  }),
  RequirementDiagram: el('RequirementDiagram', {
    data: {
      requirements: [
        { id: 'a', x: 40, y: 40, width: 180, height: 100, name: 'Aa', text: 'shall' },
        { id: 'b', x: 320, y: 40, width: 180, height: 100, name: 'Bb' },
      ],
      edges: [{ id: 'e', from: 'a', to: 'b', kind: 'derives' }],
    },
  }),
  ScreenFlow: el('ScreenFlow', {
    data: {
      screens: [
        { id: 'a', title: 'Aa', x: 40, y: 40 },
        { id: 'b', title: 'Bb', x: 360, y: 40 },
      ],
      flows: [{ from: 'a', to: 'b', label: 'tap' }],
    },
  }),
  SequenceDiagram: el('SequenceDiagram', {
    data: {
      participants: [
        { id: 'a', x: 40, name: 'Aa' },
        { id: 'b', x: 320, name: 'Bb' },
      ],
      fragments: [{ id: 'f', x: 20, y: 100, width: 420, height: 60, kind: 'loop', guard: 'each' }],
      messages: [{ id: 'm1', from: 'a', to: 'b', y: 120, label: 'req' }],
    },
  }),
  SitemapTree: el('SitemapTree', {
    data: { root: { id: 'r', label: 'Home', children: [{ id: 'a', label: 'About' }] } },
  }),
  StateDiagram: el('StateDiagram', {
    data: {
      states: [
        { id: 'a', x: 40, y: 40, title: 'Aa' },
        { id: 'b', x: 320, y: 40, title: 'Bb' },
      ],
      transitions: [{ id: 't1', from: 'a', to: 'b', label: 'ev' }],
    },
  }),
  SysMLBlockDiagram: el('SysMLBlockDiagram', {
    data: {
      blocks: [
        { id: 'a', x: 40, y: 40, width: 140, height: 90, name: 'Aa', stereotype: 'block' },
        { id: 'b', x: 360, y: 40, width: 140, height: 90, name: 'Bb' },
      ],
      relationships: [{ id: 'r1', from: 'a', to: 'b', kind: 'association' }],
    },
  }),
  TimelineDiagram: el('TimelineDiagram', {
    data: {
      axisY: 120,
      events: [
        { id: 'a', x: 40, y: 40, width: 120, height: 50, label: 'Kickoff', date: '2026-01' },
        { id: 'b', x: 260, y: 160, width: 120, height: 50, label: 'Launch', date: '2026-06' },
      ],
    },
  }),
  UMLComponentDiagram: el('UMLComponentDiagram', {
    data: {
      components: [
        { id: 'a', x: 40, y: 40, ...A, name: 'Aa' },
        { id: 'b', x: 320, y: 40, ...A, name: 'Bb' },
        { id: 'c', x: 40, y: 200, ...A, name: 'Cc' },
      ],
      dependencies: [
        { id: 'd1', from: 'a', to: 'b', label: 'uses', kind: 'dependency' },
        { id: 'd2', from: 'a', to: 'c', kind: 'call' },
      ],
    },
  }),
  UMLDeploymentDiagram: el('UMLDeploymentDiagram', {
    data: {
      environments: [{ x: 10, y: 10, width: 600, height: 300, label: 'Prod' }],
      nodes: [
        { id: 'a', x: 40, y: 40, ...A, name: 'Aa' },
        { id: 'b', x: 320, y: 40, ...A, name: 'Bb' },
        { id: 'c', x: 40, y: 200, ...A, name: 'Cc' },
      ],
      edges: [
        { id: 'e1', from: 'a', to: 'b', label: 'TCP', kind: 'network' },
        { id: 'e2', from: 'a', to: 'c', kind: 'deployment' },
      ],
    },
  }),
  UMLPackageDiagram: el('UMLPackageDiagram', {
    data: {
      packages: [
        { id: 'a', x: 40, y: 40, ...A, label: 'Aa' },
        { id: 'b', x: 320, y: 40, ...A, label: 'Bb' },
      ],
      dependencies: [{ id: 'd1', from: 'a', to: 'b', label: 'import' }],
    },
  }),
  UMLSequenceDiagram: el('UMLSequenceDiagram', {
    data: {
      participants: [
        { id: 'a', x: 40, width: 100, name: 'Aa' },
        { id: 'b', x: 320, width: 100, name: 'Bb' },
      ],
      messages: [{ id: 'm1', from: 'a', to: 'b', y: 120, label: 'req' }],
    },
  }),
  UseCaseDiagram: el('UseCaseDiagram', {
    data: {
      actors: [{ id: 'u', label: 'User', x: 20, y: 60 }],
      useCases: [
        { id: 'c', label: 'Order', x: 240, y: 60 },
        { id: 'd', label: 'Pay', x: 240, y: 140 },
      ],
      system: { label: 'Shop', x: 180, y: 20, width: 240, height: 200 },
      links: [
        { from: 'u', to: 'c' },
        { from: 'c', to: 'd', kind: 'include' },
      ],
    },
  }),
  ViewpointFrame: el('ViewpointFrame', { viewpoint: 'Operations', concerns: ['Uptime'], stakeholders: ['SRE'] }),
  WorkBreakdownStructure: el('WorkBreakdownStructure', {
    data: { root: { id: 'r', label: 'Project', children: [{ id: 'a', label: 'Design' }] } },
  }),
  IsometricScene: el('IsometricScene', { data: { cells: [{ id: 'c', x: 0, y: 0, label: 'Rack' }] } }),
  SankeyDiagram: el('SankeyDiagram', {
    data: {
      nodes: [
        { id: 'a', label: 'Aa', x: 0, y: 0 },
        { id: 'b', label: 'Bb', x: 1, y: 0 },
      ],
      links: [{ source: 'a', target: 'b', value: 10 }],
    },
  }),
  // ── 템플릿: 차트 ──
  AreaChart: el('AreaChart', {
    data: {
      series: [
        {
          id: 's',
          label: 'S',
          points: [
            { x: 0, y: 1 },
            { x: 1, y: 3 },
          ],
        },
      ],
    },
  }),
  BarChart: el('BarChart', {
    data: {
      items: [
        { id: 'a', label: 'A', value: 3 },
        { id: 'b', label: 'B', value: 5 },
      ],
    },
  }),
  Boxplot: el('Boxplot', { data: { groups: [{ id: 'g', label: 'G', values: [1, 2, 3, 4, 5, 9] }] } }),
  DotPlot: el('DotPlot', { data: { items: [{ id: 'a', label: 'A', value: 3 }] } }),
  GanttChart: el('GanttChart', { data: { tasks: [{ id: 't', label: 'T', start: 0, end: 5 }] } }),
  Histogram: el('Histogram', { data: { values: [1, 2, 2, 3, 3, 3, 4] } }),
  LineChart: el('LineChart', {
    data: {
      series: [
        {
          id: 's',
          points: [
            { x: 0, y: 1 },
            { x: 1, y: 2 },
          ],
        },
      ],
    },
  }),
  PacketDiagram: el('PacketDiagram', {
    data: {
      fields: [
        { label: 'Src', bits: 16 },
        { label: 'Dst', bits: 16 },
      ],
    },
  }),
  QuadrantChart: el('QuadrantChart', { data: { items: [{ id: 'a', label: 'A', x: 0.3, y: 0.7 }] } }),
  RadialGauge: el('RadialGauge', { data: { value: 70, label: 'Load', unit: '%' } }),
  ScatterPlot: el('ScatterPlot', { data: { series: [{ id: 's', label: 'S', points: [{ id: 'p', x: 1, y: 2 }] }] } }),
  StackedBarChart: el('StackedBarChart', {
    data: { categories: ['Q1', 'Q2'], series: [{ id: 'a', label: 'A', values: [1, 2] }] },
  }),
  UserJourneyGantt: el('UserJourneyGantt', { data: { phases: [{ id: 'p', label: 'P', start: 0, end: 3 }] } }),
  UserJourneyMap: el('UserJourneyMap', { data: { steps: [{ id: 's', label: 'S', score: 3 }] } }),
  WaterfallChart: el('WaterfallChart', {
    data: {
      items: [
        { id: 'a', label: 'A', value: 5 },
        { id: 'b', label: 'B', value: -2 },
      ],
    },
  }),
  // ── 패턴 ──
  AnnotatedIllustration: el('AnnotatedIllustration', {
    data: { annotations: [{ id: 'a', x: 200, y: 120, label: 'Part', side: 'right' }] },
  }),
  'Comparison · split': el('Comparison', {
    mode: 'split',
    data: { left: { label: 'Before', items: ['slow'] }, right: { label: 'After', items: ['fast'] } },
  }),
  'Comparison · magnitude': el('Comparison', {
    mode: 'magnitude',
    data: { left: { label: 'Before', value: 30 }, right: { label: 'After', value: 70 } },
  }),
  ...Object.fromEntries(
    (['ring', 'orbit', 'spiral', 'flywheel'] as const).map((mode) => [
      `Cycle · ${mode}`,
      el('Cycle', { mode, data: { items: [{ label: 'Plan' }, { label: 'Do' }, { label: 'Check' }] } }),
    ]),
  ),
  'Hierarchy · tree': el('Hierarchy', {
    mode: 'tree',
    data: { root: { id: 'r', label: 'CEO', children: [{ id: 'a', label: 'CTO' }] } },
  }),
  'Hierarchy · pyramid': el('Hierarchy', { mode: 'pyramid', data: { layers: [{ label: 'Top' }, { label: 'Base' }] } }),
  Pathways: el('Pathways', {
    data: {
      steps: [
        { id: 'a', label: 'Start' },
        { id: 'b', label: 'End' },
      ],
    },
  }),
  ...Object.fromEntries(
    (['horizontal', 'vertical', 'zigzag'] as const).map((orientation) => [
      `ProcessSteps · ${orientation}`,
      el('ProcessSteps', { orientation, data: { steps: [{ title: 'One', description: 'first' }, { title: 'Two' }] } }),
    ]),
  ),
  Sketchnote: el('Sketchnote', {
    data: {
      nodes: [
        { id: 'a', label: 'Aa', x: 80, y: 80 },
        { id: 'b', label: 'Bb', x: 300, y: 80 },
      ],
      connectors: [{ from: 'a', to: 'b' }],
    },
  }),
  ...Object.fromEntries(
    // waffle 은 칸을 rect 로 직접 채워 원형을 그리지 않는다
    (['cards', 'isotype', 'mosaic'] as const).map((mode) => [
      `Statistics · ${mode}`,
      el('Statistics', {
        mode,
        data: {
          items: [
            { label: 'Users', value: 60, count: 6 },
            { label: 'Other', value: 40, count: 4 },
          ],
        },
      }),
    ]),
  ),
  TimelineRoadmap: el('TimelineRoadmap', {
    data: {
      milestones: [
        { period: 'Q1', label: 'Alpha' },
        { period: 'Q2', label: 'Beta' },
      ],
    },
  }),
  // ── 분자 · 원자(안에서 다른 원형을 그리는 것) ──
  AutoSizeNode: onCanvas(el('AutoSizeNode', { id: 'n', x: 10, y: 10, title: 'Auto' })),
  C4Box: onCanvas(el('C4Box', { id: 'n', x: 10, y: 10, ...A, level: 'l2', title: 'Box', tag: 'T' })),
  ...Object.fromEntries(
    ['ContainerNode', 'DatabaseNode', 'DecisionNode', 'ExternalNode', 'PersonNode', 'ProcessNode', 'QueueNode'].map(
      (name) => [name, onCanvas(el(name, { id: 'n', x: 10, y: 10, ...A, title: 'Mol', tag: 'tag' }))],
    ),
  ),
  LegendBlock: onCanvas(el('LegendBlock', { x: 10, y: 10, kinds: ['call', 'dataFlow'] })),
  StatCard: onCanvas(el('StatCard', { x: 10, y: 10, width: 160, height: 90, label: 'Users', value: 120 })),
  StepConnector: onCanvas(el('StepConnector', { from: { x: 10, y: 10 }, to: { x: 200, y: 10 } })),
  Edge: onCanvas(el('Edge', { from: { x: 10, y: 10 }, to: { x: 300, y: 10 }, label: 'go' })),
};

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
