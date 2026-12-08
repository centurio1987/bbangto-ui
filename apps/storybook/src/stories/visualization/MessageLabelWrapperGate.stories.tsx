import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';
import {
  BPMNCollaborationDiagram,
  CommunicationDiagram,
  EdgeLabel,
  SequenceDiagram,
  UMLPackageDiagram,
  UMLSequenceDiagram,
  VisualizationStyleGuideProvider,
  baseVisualizationFoundation,
  type EdgeLabelProps,
  type VisualizationStyleGuide,
} from '@centurio1987/bbangto-ui-visualization';
import { expect } from 'storybook/test';

/**
 * 메시지 라벨 wrapper 게이트 (KAN-090) — 가이드가 연결선 라벨 wrapper(EdgeLabel)를 등록하면 메시지 · 의존 · 메시지 흐름 이름에도
 * 그 장식이 붙는가, 그리고 가이드 없이 그린 이름은 바꾸기 전 위치에 그대로 있는가.
 *
 * SequenceDiagram · UMLSequenceDiagram · CommunicationDiagram · UMLPackageDiagram · BPMNCollaborationDiagram 은 이 이름들을
 * <text> 로 직접 써서 EdgeLabel wrapper 를 거치지 않았다. 시험 wrapper 는 원형을 그대로 그리고 그 기준점에 분홍 점을 하나 찍는다.
 *
 * 위치 시험은 Provider 없이 그린 이름의 글자 상자(`getBBox()`)를 잰다. 바꾸기 전 메시지 이름은 글자 바닥을, EdgeLabel 은 글자
 * 가운데를 기준점에 맞추므로 정적 마크업으로는 같은지 알 수 없다. 아래 BEFORE 는 바꾸기 전 코드(main f3e3815)에서 잰 값이고,
 * 허용치는 2px 이다(글자 크기 10px 의 5분의 1, 카드 KAN-090 「바뀌는 그림」).
 */
const HALO = '#ff4fa3';

function DecorEdgeLabel(props: EdgeLabelProps) {
  return (
    <g data-gate-decor="EdgeLabel">
      <circle data-gate-halo="" cx={props.x} cy={props.y} r={3} style={{ fill: HALO }} />
      <EdgeLabel {...props} />
    </g>
  );
}

const GUIDE: VisualizationStyleGuide = {
  name: 'message-label-wrapper-gate',
  foundations: baseVisualizationFoundation,
  wrapperComponents: { EdgeLabel: DecorEdgeLabel },
};

const SEQ_PARTS = [
  { id: 'u', x: 20, width: 90, name: 'User' },
  { id: 'w', x: 220, width: 90, name: 'Web' },
];
const SEQ_MSGS = (p: string) => [
  { id: 'm1', from: 'u', to: 'w', y: 90, label: `${p}-call` },
  { id: 'm2', from: 'w', to: 'u', y: 140, label: `${p}-ret`, kind: 'return' as const },
];

/** 템플릿 → 그림과 이름 글자들 */
const CASES: { name: string; draw: ReactNode; marks: string[] }[] = [
  {
    name: 'SequenceDiagram',
    draw: <SequenceDiagram data={{ participants: SEQ_PARTS, messages: SEQ_MSGS('seq') }} lifelineHeight={160} />,
    marks: ['seq-call', 'seq-ret'],
  },
  {
    name: 'UMLSequenceDiagram',
    draw: <UMLSequenceDiagram data={{ participants: SEQ_PARTS, messages: SEQ_MSGS('usq') }} lifelineHeight={160} />,
    marks: ['usq-call', 'usq-ret'],
  },
  {
    name: 'CommunicationDiagram',
    draw: (
      <CommunicationDiagram
        data={{
          objects: [
            { id: 'a', x: 20, y: 30, width: 120, height: 44, classifier: 'Page' },
            { id: 'b', x: 260, y: 30, width: 120, height: 44, classifier: 'Api' },
            { id: 'c', x: 260, y: 190, width: 120, height: 44, classifier: 'Db' },
          ],
          links: [
            {
              id: 'l1',
              from: 'a',
              to: 'b',
              messages: [
                { order: '1', label: 'com-h1' },
                { order: '2', label: 'com-h2', direction: 'backward' as const },
              ],
            },
            { id: 'l2', from: 'b', to: 'c', messages: [{ order: '1.1', label: 'com-v' }] },
          ],
        }}
      />
    ),
    marks: ['com-h1', 'com-h2', 'com-v'],
  },
  {
    name: 'UMLPackageDiagram',
    draw: (
      <UMLPackageDiagram
        data={{
          packages: [
            { id: 'a', x: 20, y: 40, width: 110, height: 60, label: 'ui' },
            { id: 'b', x: 260, y: 40, width: 110, height: 60, label: 'core' },
            { id: 'c', x: 260, y: 180, width: 110, height: 60, label: 'db' },
          ],
          dependencies: [
            { id: 'd1', from: 'a', to: 'b', label: 'pkg-import' },
            { id: 'd2', from: 'b', to: 'c', kind: 'access' as const, label: 'pkg-access' },
          ],
        }}
      />
    ),
    marks: ['pkg-import', 'pkg-access'],
  },
  {
    name: 'BPMNCollaborationDiagram',
    draw: (
      <BPMNCollaborationDiagram
        data={{
          pools: [
            { id: 'p1', x: 0, y: 0, width: 400, height: 110, label: 'Shop' },
            { id: 'p2', x: 0, y: 150, width: 400, height: 110, label: 'Bank' },
          ],
          tasks: [
            { id: 't1', x: 60, y: 25, width: 100, height: 56, label: 'Order' },
            { id: 't2', x: 240, y: 25, width: 100, height: 56, label: 'Ship' },
            { id: 't3', x: 60, y: 175, width: 100, height: 56, label: 'Pay' },
          ],
          sequenceFlows: [{ id: 'f1', from: 't1', to: 't2' }],
          messageFlows: [{ id: 'mf1', from: 't1', to: 't3', label: 'bpc-msg' }],
        }}
      />
    ),
    marks: ['bpc-msg'],
  },
];

function Grid() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 420px)', gap: 16 }}>
      {CASES.map((c) => (
        <figure key={c.name} data-gate-template={c.name} style={{ margin: 0, height: 320 }}>
          <figcaption style={{ font: '12px sans-serif' }}>{c.name}</figcaption>
          <div style={{ height: 300 }}>{c.draw}</div>
        </figure>
      ))}
    </div>
  );
}

/** 이름 글자를 담은 <text> — 커뮤니케이션은 「번호: 글」이라 글자를 포함하는 것으로 찾는다 */
function textOf(box: Element, mark: string): SVGTextElement | undefined {
  return Array.from(box.querySelectorAll<SVGTextElement>('text')).find((t) => (t.textContent ?? '').includes(mark));
}

const meta = {
  title: 'VISUALIZATION/Templates/Message Label Wrapper Gate',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const MessageLabelWrapperGate: Story = {
  render: () => (
    <VisualizationStyleGuideProvider styleGuide={GUIDE} fonts="none">
      <Grid />
    </VisualizationStyleGuideProvider>
  ),
  play: async ({ canvasElement }) => {
    const boxes = Array.from(canvasElement.querySelectorAll<HTMLElement>('[data-gate-template]'));
    await expect(boxes.map((b) => b.dataset.gateTemplate)).toEqual(CASES.map((c) => c.name));
    const result = boxes.map((box, i) => {
      const missing = CASES[i].marks.filter((m) => !textOf(box, m)?.closest('[data-gate-decor="EdgeLabel"]'));
      // 장식 없이 그려진 연결선 라벨 원형 — wrapper 를 거치지 않은 것
      const bare = Array.from(box.querySelectorAll('[data-bbangto-viz-edge-label]')).filter((el) => !el.closest('[data-gate-decor]')).length;
      return { template: CASES[i].name, missing, bare };
    });
    await expect(result).toEqual(CASES.map((c) => ({ template: c.name, missing: [], bare: 0 })));
  },
};

/** 바꾸기 전 코드에서 잰 이름 글자 상자의 가운데(svg 좌표, 소수 첫째 자리) */
const BEFORE: Record<string, { cx: number; cy: number }> = {
  'seq-call': { cx: 165, cy: 81.5 },
  'seq-ret': { cx: 165.2, cy: 131.5 },
  'usq-call': { cx: 165.2, cy: 82.9 },
  'usq-ret': { cx: 165.2, cy: 132.9 },
  'com-h1': { cx: 200, cy: 28 },
  'com-h2': { cx: 200, cy: 0 },
  'com-v': { cx: 268, cy: 132 },
  'pkg-import': { cx: 195, cy: 67.7 },
  'pkg-access': { cx: 315.1, cy: 137.7 },
  'bpc-msg': { cx: 110, cy: 126 },
};

export const MessageLabelPosition: Story = {
  render: () => <Grid />,
  play: async ({ canvasElement }) => {
    const boxes = Array.from(canvasElement.querySelectorAll<HTMLElement>('[data-gate-template]'));
    const now: Record<string, { cx: number; cy: number }> = {};
    boxes.forEach((box, i) => {
      for (const mark of CASES[i].marks) {
        const b = textOf(box, mark)!.getBBox();
        now[mark] = { cx: Math.round((b.x + b.width / 2) * 10) / 10, cy: Math.round((b.y + b.height / 2) * 10) / 10 };
      }
    });
    await expect(Object.keys(now).sort()).toEqual(Object.keys(BEFORE).sort());
    const moved = Object.entries(now)
      .filter(([m, p]) => Math.abs(p.cx - BEFORE[m].cx) > 2 || Math.abs(p.cy - BEFORE[m].cy) > 2)
      .map(([m, p]) => `${m}: (${BEFORE[m].cx}, ${BEFORE[m].cy}) → (${p.cx}, ${p.cy})`);
    await expect(moved).toEqual([]);
  },
};
