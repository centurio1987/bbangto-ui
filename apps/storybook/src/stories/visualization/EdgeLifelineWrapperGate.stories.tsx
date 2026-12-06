import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';
import {
  Edge,
  IsometricScene,
  Lifeline,
  SitemapTree,
  UMLSequenceDiagram,
  VisualizationStyleGuideProvider,
  WorkBreakdownStructure,
  baseVisualizationFoundation,
  type EdgeProps,
  type LifelineProps,
  type VisualizationStyleGuide,
} from '@centurio1987/bbangto-ui-visualization';
import { expect } from 'storybook/test';

/**
 * Edge · Lifeline wrapper 게이트 (KAN-086) — 가이드가 연결선 · 생명선 wrapper 를 등록하면 네 템플릿의 선마다 그 장식이 붙는가.
 *
 * KAN-080 이 템플릿의 원형 호출을 대리 부품으로 바꿨지만, SitemapTree · WorkBreakdownStructure 의 가지 선과 IsometricScene 의
 * 입체 연결선은 원형 Edge 와 같은 표시를 단 path 를 손수 그렸고, UMLSequenceDiagram 의 생명선은 파일 안의 제 함수로 그렸다.
 * 그래서 가이드 wrapper 를 거치지 않았다. 카탈로그 가이드 30종은 Edge · Lifeline wrapper 를 등록하지 않아 그 그림으로는 이것을
 * 볼 수 없으므로, 두 wrapper 만 등록한 시험 가이드로 그린다.
 *
 * 시험 wrapper 는 원형을 그대로 그리고 뒤에 분홍 띠를 깐다. 템플릿마다 ① 장식 없이 그려진 연결선 · 생명선이 없고 ② 장식 수가
 * 재료의 연결 · 참가자 수와 같은지 본다.
 */
const HALO = '#ff4fa3';

function DecorEdge(props: EdgeProps) {
  return (
    <g data-gate-decor="Edge">
      <Edge
        {...props}
        data-gate-halo=""
        label={undefined}
        fromLabel={undefined}
        toLabel={undefined}
        markerStart="none"
        markerEnd="none"
        stroke={HALO}
        strokeWidth={8}
        strokeDasharray="none"
        style={{ opacity: 0.35 }}
      />
      <Edge {...props} />
    </g>
  );
}

function DecorLifeline(props: LifelineProps) {
  const w = props.headWidth ?? 80;
  const h = props.headHeight ?? 32;
  return (
    <g data-gate-decor="Lifeline">
      <rect
        data-gate-halo=""
        x={props.x - w / 2 - 6}
        y={props.y - 6}
        width={w + 12}
        height={h + 12}
        rx={6}
        style={{ fill: HALO, opacity: 0.35 }}
      />
      <Lifeline {...props} />
    </g>
  );
}

const GUIDE: VisualizationStyleGuide = {
  name: 'edge-lifeline-wrapper-gate',
  foundations: baseVisualizationFoundation,
  wrapperComponents: { Edge: DecorEdge, Lifeline: DecorLifeline },
};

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
  links: [{ from: 'a', to: 'b' }, { from: 'a', to: 'c' }, { from: 'b', to: 'd', order: 'yx' as const }],
};
const UML = {
  participants: [
    { id: 'u', x: 20, width: 90, name: 'User' },
    { id: 'w', x: 160, width: 90, name: 'Web' },
    { id: 'd', x: 300, width: 90, name: 'DB', fill: '#e8f0ff', stroke: '#2a4a8a' },
  ],
  messages: [
    { id: 'm1', from: 'u', to: 'w', y: 90, label: 'login' },
    { id: 'm2', from: 'w', to: 'd', y: 130, label: 'query' },
    { id: 'm3', from: 'd', to: 'w', y: 170, label: 'rows', kind: 'return' as const },
  ],
};

/** 템플릿 → 그림과 장식 수의 기대값. 가지 선 수는 부모가 있는 노드 수(6), 입체 연결선은 연결 수, UML 의 Edge 는 메시지다. */
const CASES: { name: string; draw: ReactNode; Edge: number; Lifeline: number }[] = [
  { name: 'SitemapTree', draw: <SitemapTree data={TREE} />, Edge: 6, Lifeline: 0 },
  { name: 'WorkBreakdownStructure', draw: <WorkBreakdownStructure data={TREE} />, Edge: 6, Lifeline: 0 },
  { name: 'IsometricScene', draw: <IsometricScene data={ISO} />, Edge: ISO.links.length, Lifeline: 0 },
  {
    name: 'UMLSequenceDiagram',
    draw: <UMLSequenceDiagram data={UML} lifelineHeight={180} />,
    Edge: UML.messages.length,
    Lifeline: UML.participants.length,
  },
];

const meta = {
  title: 'VISUALIZATION/Templates/Edge Lifeline Wrapper Gate',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const EdgeLifelineWrapperGate: Story = {
  render: () => (
    <VisualizationStyleGuideProvider styleGuide={GUIDE} fonts="none">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 420px)', gap: 16 }}>
        {CASES.map((c) => (
          <figure key={c.name} data-gate-template={c.name} style={{ margin: 0, height: 300 }}>
            <figcaption style={{ font: '12px sans-serif' }}>{c.name}</figcaption>
            <div style={{ height: 280 }}>{c.draw}</div>
          </figure>
        ))}
      </div>
    </VisualizationStyleGuideProvider>
  ),
  play: async ({ canvasElement }) => {
    const boxes = Array.from(canvasElement.querySelectorAll<HTMLElement>('[data-gate-template]'));
    await expect(boxes.map((b) => b.dataset.gateTemplate)).toEqual(CASES.map((c) => c.name));
    const result = boxes.map((box, i) => {
      const bare = (sel: string) => Array.from(box.querySelectorAll(sel)).filter((el) => !el.closest('[data-gate-decor]')).length;
      return {
        name: CASES[i]!.name,
        // 장식 없이 그려진 연결선 · 생명선 — 템플릿이 wrapper 를 건너뛴 것
        bareConnector: bare('[data-viz-part="connector"]'),
        bareLifeline: bare('[data-bbangto-viz-lifeline]'),
        Edge: box.querySelectorAll('[data-gate-decor="Edge"]').length,
        Lifeline: box.querySelectorAll('[data-gate-decor="Lifeline"]').length,
      };
    });
    await expect(result).toEqual(
      CASES.map((c) => ({ name: c.name, bareConnector: 0, bareLifeline: 0, Edge: c.Edge, Lifeline: c.Lifeline })),
    );
  },
};
