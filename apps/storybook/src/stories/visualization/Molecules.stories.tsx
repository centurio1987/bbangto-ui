import type { Meta, StoryObj } from '@storybook/react';
import {
  Canvas,
  VisualizationStyleGuideProvider,
  PersonNode,
  ExternalNode,
  ContainerNode,
  DatabaseNode,
  QueueNode,
  DecisionNode,
  ProcessNode,
  ClassBox,
  StateNode,
  EntityTable,
  C4Box,
  MockupNode,
  AutoSizeNode,
  Edge,
  LegendBlock,
  type NodeShape,
  RELATION_KINDS,
  RELATION_KIND_NAMES,
  RELATION_LINE_STYLES,
} from '@centurio1987/bbangto-ui-visualization';
import { blueprintTechnical01VizStyleGuide } from '@centurio1987/bbangto-ui-visualization-style-guide-catalog';
import { expect } from 'storybook/test';
import { inRealNode } from './_wrapperDecor';

const meta = {
  title: 'VISUALIZATION/Molecules',
  component: Canvas,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  decorators: [
    (Story: React.ComponentType) => (
      <VisualizationStyleGuideProvider styleGuide={blueprintTechnical01VizStyleGuide}>
        <Story />
      </VisualizationStyleGuideProvider>
    ),
  ],
} satisfies Meta<typeof Canvas>;

export default meta;
type Story = StoryObj<typeof meta>;

// ──────────────────────────────────────────────
// 1. SemanticFills — molecule fill from token
// ──────────────────────────────────────────────
export const SemanticFills: Story = {
  render: () => (
    <Canvas viewBox="0 0 800 160" width={800} height={160} title="Semantic nodes">
      <PersonNode id="p" x={10} y={10} width={100} height={140} title="User" />
      <ExternalNode id="e" x={120} y={10} width={100} height={140} title="External" />
      <ContainerNode id="c" x={230} y={10} width={100} height={140} title="Container" />
      <DatabaseNode id="d" x={340} y={10} width={100} height={140} title="Database" />
      <QueueNode id="q" x={450} y={10} width={100} height={140} title="Queue" />
      <DecisionNode id="dec" x={560} y={10} width={100} height={140} title="Decision" />
      <ProcessNode id="proc" x={670} y={10} width={100} height={140} title="Process" />
    </Canvas>
  ),
  play: async ({ canvasElement }) => {
    const person = canvasElement.querySelector('[data-bbangto-viz-molecule="person"]');
    await expect(person).not.toBeNull();

    // fill resolves to blueprint person color: #C5B6EE = rgb(197, 182, 238)
    const personShape = person?.querySelector(inRealNode('[data-bbangto-viz-node-shape]')) as SVGElement | null;
    await expect(personShape).not.toBeNull();
    const personFill = getComputedStyle(personShape!).fill;
    await expect(personFill).toBe('rgb(197, 182, 238)');

    // [tag] text present
    const personTag = person?.querySelector('[data-bbangto-viz-tag]');
    await expect(personTag).not.toBeNull();
    // Storybook 의 blueprint 가이드 Tag wrapper 는 대문자로 쓴다(KAN-080 부터 분자의 Tag 도 wrapper 를 거친다)
    await expect(personTag?.textContent?.toLowerCase()).toBe('[person]');

    // All 7 molecule kinds present
    for (const kind of ['person', 'external', 'container', 'database', 'queue', 'decision', 'process']) {
      const el = canvasElement.querySelector(`[data-bbangto-viz-molecule="${kind}"]`);
      await expect(el).not.toBeNull();
    }
  },
};

// ──────────────────────────────────────────────
// 2. GlyphPresence — inline <svg> with data attr
// ──────────────────────────────────────────────
export const GlyphPresence: Story = {
  render: () => (
    <Canvas viewBox="0 0 550 160" width={550} height={160} title="Glyph presence">
      <PersonNode id="p" x={10} y={10} width={100} height={140} title="Person" />
      <ExternalNode id="e" x={120} y={10} width={100} height={140} title="External" />
      <ContainerNode id="c" x={230} y={10} width={100} height={140} title="Container" />
      <DatabaseNode id="d" x={340} y={10} width={100} height={140} title="DB" />
      <QueueNode id="q" x={450} y={10} width={100} height={140} title="Queue" />
    </Canvas>
  ),
  play: async ({ canvasElement }) => {
    const glyphs = canvasElement.querySelectorAll('[data-bbangto-viz-glyph]');
    await expect(glyphs.length).toBeGreaterThanOrEqual(5);
    for (const glyph of glyphs) {
      await expect(glyph.tagName.toLowerCase()).toBe('svg');
    }
  },
};

// ──────────────────────────────────────────────
// 3. ExternalNode dashed stroke
// ──────────────────────────────────────────────
export const ExternalNodeDashed: Story = {
  render: () => (
    <Canvas viewBox="0 0 200 160" width={200} height={160} title="External dashed">
      <ExternalNode id="e" x={20} y={10} width={160} height={140} title="External System" />
    </Canvas>
  ),
  play: async ({ canvasElement }) => {
    const external = canvasElement.querySelector('[data-bbangto-viz-molecule="external"]');
    await expect(external).not.toBeNull();
    const shape = external?.querySelector('[data-bbangto-viz-node-shape]') as SVGElement | null;
    await expect(shape).not.toBeNull();
    // stroke-dasharray must be set (not none / empty)
    const dasharray = getComputedStyle(shape!).strokeDasharray;
    await expect(dasharray).not.toBe('none');
    await expect(dasharray.trim()).not.toBe('');
  },
};

// ──────────────────────────────────────────────
// 4. C4Box levels — border width hierarchy
// ──────────────────────────────────────────────
export const C4BoxLevels: Story = {
  render: () => (
    <Canvas viewBox="0 0 450 160" width={450} height={160} title="C4 box levels">
      <C4Box id="l1" x={10} y={10} width={130} height={140} level="l1" title="Software System" />
      <C4Box id="l2" x={160} y={10} width={130} height={140} level="l2" title="Container" />
      <C4Box id="l3" x={310} y={10} width={130} height={140} level="l3" title="Component" />
    </Canvas>
  ),
  play: async ({ canvasElement }) => {
    const l1 = canvasElement.querySelector('[data-bbangto-viz-c4-box="l1"]');
    const l2 = canvasElement.querySelector('[data-bbangto-viz-c4-box="l2"]');
    const l3 = canvasElement.querySelector('[data-bbangto-viz-c4-box="l3"]');
    await expect(l1).not.toBeNull();
    await expect(l2).not.toBeNull();
    await expect(l3).not.toBeNull();

    const l1Shape = l1?.querySelector(inRealNode('[data-bbangto-viz-node-shape]')) as SVGElement | null;
    const l2Shape = l2?.querySelector(inRealNode('[data-bbangto-viz-node-shape]')) as SVGElement | null;
    const l3Shape = l3?.querySelector(inRealNode('[data-bbangto-viz-node-shape]')) as SVGElement | null;

    const l1sw = parseFloat(getComputedStyle(l1Shape!).strokeWidth);
    const l2sw = parseFloat(getComputedStyle(l2Shape!).strokeWidth);
    const l3sw = parseFloat(getComputedStyle(l3Shape!).strokeWidth);

    await expect(l1sw).toBe(3);
    await expect(l2sw).toBe(2);
    await expect(l3sw).toBeCloseTo(1.4, 1);
  },
};

// ──────────────────────────────────────────────
// 5. ClassBox — 3 sections
// ──────────────────────────────────────────────
export const ClassBoxSections: Story = {
  render: () => (
    <Canvas viewBox="0 0 220 200" width={220} height={200} title="ClassBox">
      <ClassBox
        id="cls"
        x={20}
        y={10}
        width={180}
        height={180}
        name="MyClass"
        attributes={['- id: string', '+ name: string']}
        methods={['+ getName(): string', '+ setName(n): void']}
      />
    </Canvas>
  ),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector('[data-bbangto-viz-class-box]');
    await expect(box).not.toBeNull();

    const sections = canvasElement.querySelectorAll('[data-bbangto-viz-class-section]');
    await expect(sections.length).toBe(3);

    const nameText = sections[0]?.querySelector('text');
    await expect(nameText?.textContent).toBe('MyClass');
  },
};

// ──────────────────────────────────────────────
// 6. StateNode variants — start / normal / end
// ──────────────────────────────────────────────
export const StateNodeVariants: Story = {
  render: () => (
    <Canvas viewBox="0 0 400 120" width={400} height={120} title="StateNode">
      <StateNode id="start" x={20} y={40} variant="start" />
      <StateNode id="normal" x={80} y={10} width={200} height={100} title="Processing" variant="normal" />
      <StateNode id="end" x={320} y={40} variant="end" />
    </Canvas>
  ),
  play: async ({ canvasElement }) => {
    const start = canvasElement.querySelector('[data-bbangto-viz-state="start"]');
    await expect(start).not.toBeNull();
    const startCircle = start?.querySelector('circle');
    await expect(startCircle).not.toBeNull();

    const normal = canvasElement.querySelector('[data-bbangto-viz-state="normal"]');
    await expect(normal).not.toBeNull();

    const end = canvasElement.querySelector('[data-bbangto-viz-state="end"]');
    await expect(end).not.toBeNull();
    const endCircles = end?.querySelectorAll('circle');
    await expect(endCircles!.length).toBeGreaterThanOrEqual(2);
  },
};

// ──────────────────────────────────────────────
// 7. EntityTable — header + rows
// ──────────────────────────────────────────────
export const EntityTableBasic: Story = {
  render: () => (
    <Canvas viewBox="0 0 240 200" width={240} height={200} title="EntityTable">
      <EntityTable
        id="user"
        x={20}
        y={10}
        width={200}
        name="User"
        attributes={[
          { name: 'id', type: 'int', key: 'PK' },
          { name: 'email', type: 'varchar' },
          { name: 'name', type: 'varchar' },
        ]}
      />
    </Canvas>
  ),
  play: async ({ canvasElement }) => {
    const table = canvasElement.querySelector('[data-bbangto-viz-entity-table]');
    await expect(table).not.toBeNull();

    const header = canvasElement.querySelector('[data-bbangto-viz-entity-header]');
    await expect(header).not.toBeNull();
    await expect(header?.querySelector('text')?.textContent).toBe('User');

    const rows = canvasElement.querySelectorAll('[data-bbangto-viz-entity-row]');
    await expect(rows.length).toBe(3);
  },
};

// ── MockupNode (ScreenFlow용 프레임 노드) ──────────────────────────────
export const MockupNodeVariants: Story = {
  render: () => (
    <Canvas viewBox="0 0 460 240" width={460} height={240} title="Mockup nodes">
      <MockupNode id="m1" x={20} y={30} width={180} height={160} title="Home" variant="browser" />
      <MockupNode id="m2" x={260} y={30} width={110} height={180} title="App" variant="mobile" />
    </Canvas>
  ),
  play: async ({ canvasElement }) => {
    const mocks = canvasElement.querySelectorAll('[data-bbangto-viz-mockup-node]');
    await expect(mocks.length).toBe(2);
    await expect(canvasElement.textContent).toContain('Home');
  },
};

// ── LegendBlock (관계선 범례, KAN-082 .2) ──────────────────────────────
// 관계 종류 열 가지를 모두 세운 범례. 견본 선은 Edge 로 그려 템플릿 선과 같은 마커 · 대시를 쓴다 —
// 견본마다 대시와 화살촉이 RELATION_LINE_STYLES 와 같은지, 이름이 RELATION_KIND_NAMES 와 같은지 본다.
export const LegendBlockAllKinds: Story = {
  render: () => (
    <Canvas viewBox="0 0 220 240" width={220} height={240} title="Relation legend">
      <LegendBlock x={10} y={10} kinds={RELATION_KINDS} />
    </Canvas>
  ),
  play: async ({ canvasElement }) => {
    const legend = canvasElement.querySelector('[data-bbangto-viz-legend]');
    await expect(legend).not.toBeNull();
    const items = Array.from(legend!.querySelectorAll('[data-bbangto-viz-legend-item]'));
    await expect(items.map((g) => g.getAttribute('data-bbangto-viz-legend-item'))).toEqual([...RELATION_KINDS]);
    for (const g of items) {
      const kind = g.getAttribute('data-bbangto-viz-legend-item') as (typeof RELATION_KINDS)[number];
      await expect(g.querySelector('text')?.textContent).toBe(RELATION_KIND_NAMES[kind]);
      const line = g.querySelector('path[data-viz-part="connector"]') as SVGPathElement;
      const want = RELATION_LINE_STYLES[kind];
      // 대시 — 실선은 none, 나머지는 「6 4」 · 「2 4」
      const dash = getComputedStyle(line).strokeDasharray.replace(/px/g, '').replace(/,\s*/g, ' ');
      await expect({ kind, dash }).toEqual({ kind, dash: want.strokeDasharray });
      // 화살촉 — 없으면 속성이 없다
      const end = line.getAttribute('marker-end');
      const start = line.getAttribute('marker-start');
      await expect({ kind, end: want.markerEnd === 'none' ? end === null : !!end, start: want.markerStart ? !!start : start === null }).toEqual({
        kind,
        end: true,
        start: true,
      });
    }
  },
};

// ──────────────────────────────────────────────
// 크기를 받지 않는 노드 — 내용으로 크기를 정하고 Edge 가 잇는다 (KAN-080 S4)
// ──────────────────────────────────────────────
const AUTO_NODES: { id: string; title: string; subtitle?: string; shape: NodeShape }[] = [
  { id: 'gw', title: 'API Gateway', subtitle: 'Kong 3.6', shape: 'rect' },
  { id: 'order', title: '주문 서비스', shape: 'rounded' },
  { id: 'pay', title: '결제 서비스 데이터베이스 연동 모듈', shape: 'stadium' },
  { id: 'ok', title: '승인됐나?', shape: 'diamond' },
  { id: 'db', title: '주문 데이터베이스', subtitle: 'PostgreSQL 16', shape: 'cylinder' },
  { id: 'notify', title: '알림 발송', shape: 'hexagon' },
  { id: 'done', title: '완료', shape: 'ellipse' },
];

export const AutoSizeNodeFitsContent: Story = {
  render: () => (
    <Canvas viewBox="0 0 900 460" width={900} height={460} title="AutoSizeNode">
      {AUTO_NODES.map((n, i) => (
        <AutoSizeNode
          key={n.id}
          id={n.id}
          x={20 + (i % 4) * 220}
          y={30 + Math.floor(i / 4) * 220}
          title={n.title}
          subtitle={n.subtitle}
          shape={n.shape}
          maxWidth={190}
        />
      ))}
      {AUTO_NODES.slice(1).map((n, i) => (
        <Edge key={n.id} from={AUTO_NODES[i]!.id} to={n.id} />
      ))}
    </Canvas>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    // 1. Edge 가 크기 노드를 찾았다 — 못 찾으면 Edge 는 아무것도 그리지 않는다
    const edges = canvasElement.querySelectorAll('[data-bbangto-viz-edge]');
    await expect(edges.length).toBe(AUTO_NODES.length - 1);

    // 2. 글자 상자의 네 꼭짓점이 노드 도형의 칠한 영역 안에 있다
    const outside: string[] = [];
    for (const g of canvasElement.querySelectorAll('[data-bbangto-viz-molecule="auto-size"]')) {
      const shape = g.querySelector('[data-bbangto-viz-node-shape]') as SVGGeometryElement;
      for (const t of g.querySelectorAll('text')) {
        const b = (t as SVGTextElement).getBBox();
        const corners: [number, number][] = [
          [b.x + 0.5, b.y + 0.5],
          [b.x + b.width - 0.5, b.y + 0.5],
          [b.x + b.width - 0.5, b.y + b.height - 0.5],
          [b.x + 0.5, b.y + b.height - 0.5],
        ];
        if (corners.some(([x, y]) => !shape.isPointInFill(new DOMPoint(x, y)))) {
          outside.push(`${g.getAttribute('data-bbangto-viz-molecule-id')} 「${t.textContent}」`);
        }
      }
    }
    await expect(outside).toEqual([]);

    // 3. 말줄임 없이 제목이 다 나온다
    await expect([...canvasElement.querySelectorAll('text')].some((t) => t.textContent?.includes('…'))).toBe(false);
  },
};
