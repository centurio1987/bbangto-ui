import React from 'react';
import * as Viz from '../../index';

/**
 * 템플릿 · 패턴 · 분자 · Edge 재료 — 시험 여럿이 함께 쓴다(KAN-080).
 * - `templates/wrapperRouting.test.tsx`(S5): 그려진 원형이 가이드 wrapper 를 거치는가.
 * - `templates/embedGroup.test.tsx`(S8): 템플릿을 바깥 Canvas 안에 `as="group"` 으로 끼워 넣을 수 있는가.
 * 템플릿 · 패턴 폴더 밖에 두어 유형 메타 · 덮개 검사가 이 파일을 템플릿으로 세지 않는다. 배포물에는 넣지 않는다(tsup.config.ts 의 entry 가 이 폴더를 뺀다).
 */

export const RAW = Viz as unknown as Record<string, React.ComponentType<Record<string, unknown>>>;

export const el = (name: string, props: Record<string, unknown> = {}) => React.createElement(RAW[name]!, props);
/** 분자 · 원자를 그대로 그릴 때 둘레에 두는 바탕. Canvas 는 wrapper 대상이 아니다. */
export const onCanvas = (child: React.ReactElement) => el('Canvas', { viewBox: '0 0 640 360', children: child });

export const A = { width: 120, height: 60 };

/**
 * 재료 — 「파일 이름」 또는 「파일 이름 · 갈래」 → 그릴 요소. 데이터는 파일이 그리는 원형이 하나 이상씩 나올 만큼만 둔다.
 * 범례(LegendBlock)는 관계 종류가 둘 이상일 때 나오므로 관계를 두 종류 둔다. 파일 이름이 원형 이름이면(분자 · Edge) 그
 * 원형 자신은 이 시험이 원형 그대로 그리므로 셈에서 뺀다.
 */
export const CASES: Record<string, React.ReactElement> = {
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
  // 연결이 있어야 입체 연결선(Edge)이 그려진다 — 연결 없이 칸 하나만 그리던 때는 경유 시험이 연결선을 못 봤다(KAN-086)
  IsometricScene: el('IsometricScene', {
    data: {
      cells: [
        { id: 'c', x: 0, y: 0, label: 'Rack' },
        { id: 'd', x: 2, y: 0, label: 'Db' },
      ],
      links: [{ from: 'c', to: 'd' }],
    },
  }),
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

/**
 * 원형을 그리지 않아 `CASES` 에 없는 템플릿의 재료 — 끼워 넣기 시험(S8)만 쓴다. `CASES` 에 넣으면 wrapper 경유 시험이
 * 「원형을 하나도 그리지 않는 재료」로 실패한다. 메타 프레임 둘은 슬롯에 그림 하나를 넣어 슬롯 svg 까지 그리게 한다.
 */
export const EMBED_ONLY: Record<string, React.ReactElement> = {
  ChordDiagram: el('ChordDiagram', {
    data: { nodes: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }], matrix: [[0, 3], [2, 0]] },
  }),
  ChoroplethMap: el('ChoroplethMap', {
    data: { regions: [{ id: 'r', d: 'M10 10 L110 10 L110 80 Z', label: 'R' }], items: [{ id: 'r', value: 3 }] },
  }),
  Fishbone: el('Fishbone', { data: { problem: 'Late', categories: [{ id: 'c', label: 'People', causes: ['Skill'] }] } }),
  GitGraph: el('GitGraph', {
    data: {
      branches: [{ id: 'main', label: 'main' }, { id: 'dev', label: 'dev' }],
      commits: [{ id: 'c1', branch: 'main' }, { id: 'c2', branch: 'dev' }, { id: 'c3', branch: 'main' }],
      merges: [{ from: 'c2', to: 'c3' }],
    },
  }),
  Heatmap: el('Heatmap', { data: { rows: ['r1'], cols: ['c1', 'c2'], cells: [{ row: 'r1', col: 'c1', value: 1 }, { row: 'r1', col: 'c2', value: 2 }] } }),
  Kruchten4Plus1View: el('Kruchten4Plus1View', {
    data: { logical: ['Class'] },
    slots: { logical: React.createElement('rect', { x: 0, y: 0, width: 40, height: 20 }) },
  }),
  PieChart: el('PieChart', { data: { items: [{ id: 'a', label: 'A', value: 2 }, { id: 'b', label: 'B', value: 1 }] } }),
  RadarChart: el('RadarChart', { data: { axes: ['x', 'y', 'z'], series: [{ id: 's', values: [1, 2, 3] }] } }),
  Treemap: el('Treemap', { data: { items: [{ id: 'a', label: 'A', value: 2 }, { id: 'b', label: 'B', value: 1 }] } }),
  ViewsAndBeyondFrame: el('ViewsAndBeyondFrame', {
    data: { module: ['Pkg'] },
    slots: { module: React.createElement('rect', { x: 0, y: 0, width: 40, height: 20 }) },
  }),
  ZenUMLDiagram: el('ZenUMLDiagram', {
    data: {
      participants: [{ id: 'u', x: 40, name: 'User' }, { id: 'a', x: 240, name: 'API' }],
      messages: [{ id: 'm', from: 'u', to: 'a', y: 100, label: 'call' }],
    },
  }),
};
