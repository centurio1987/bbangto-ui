import { describe, it, expect } from 'vitest';
import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  CommunicationDiagram,
  SequenceDiagram,
  UMLSequenceDiagram,
  VisualizationStyleGuideProvider,
} from '@centurio1987/bbangto-ui-visualization';
import { vizStyleGuideCatalog } from './index';

// KAN-090 S1 — 카탈로그 가이드의 선 라벨 장식이 메시지 이름에도 붙고, 그 상자가 화살표와 겹치지 않는다.
//
// 가이드 30종은 모두 EdgeLabel wrapper 를 등록하고 바탕 · 글자 크기 · 여백을 저마다 덮는다. 메시지 이름은 화살표 위(시퀀스 ·
// 커뮤니케이션 가로 링크)나 왼쪽(커뮤니케이션 세로 링크)에 놓이므로, 가이드가 상자를 키워도 화살표 쪽 가장자리가 선을 넘지 않아야
// 한다. 화살표가 늘 가로나 세로인 이 셋만 본다 — UML 패키지 의존 · BPMN 협업 메시지 흐름은 두 상자 가운데를 이은 연결선이 비스듬할
// 수 있어 지금도 글자가 연결선에 걸치고, KAN-090 은 그 위치를 지킨다(정할 것 2).

interface Case {
  name: string;
  el: ReactElement;
  mark: string;
  /** 화살표 — 가로면 y, 세로면 x 와, 선 굵기 */
  arrow: (html: string) => { axis: 'y' | 'x'; at: number; width: number };
}

const SEQ_PARTS = [
  { id: 'a', x: 40, width: 100, name: 'Aa' },
  { id: 'b', x: 320, width: 100, name: 'Bb' },
];

/** 메시지 묶음(`data-bbangto-viz-message`) 안 첫 path 의 시작 · 끝 좌표 */
function messageArrow(html: string, order: string) {
  const at = html.indexOf(`data-bbangto-viz-message="${order}"`);
  const d = html.slice(at).match(/<path[^>]*\bd="([^"]+)"/)![1].match(/-?[\d.]+/g)!.map(Number);
  return { x1: d[0], y1: d[1], x2: d[d.length - 2], y2: d[d.length - 1] };
}

const CASES: Case[] = [
  {
    name: 'SequenceDiagram',
    el: createElement(SequenceDiagram, {
      data: { participants: SEQ_PARTS, messages: [{ id: 'm1', from: 'a', to: 'b', y: 120, label: 'SEQ_msg' }] },
    }),
    mark: 'SEQ_msg',
    arrow: () => ({ axis: 'y', at: 120, width: 1.5 }),
  },
  {
    name: 'UMLSequenceDiagram',
    el: createElement(UMLSequenceDiagram, {
      data: { participants: SEQ_PARTS, messages: [{ id: 'm1', from: 'a', to: 'b', y: 120, label: 'USQ_msg' }] },
    }),
    mark: 'USQ_msg',
    arrow: () => ({ axis: 'y', at: 120, width: 1.5 }),
  },
  {
    name: 'CommunicationDiagram 가로 링크',
    el: createElement(CommunicationDiagram, {
      data: {
        objects: [
          { id: 'a', x: 20, y: 40, width: 140, height: 50, classifier: 'A' },
          { id: 'b', x: 360, y: 40, width: 140, height: 50, classifier: 'B' },
        ],
        links: [{ id: 'l1', from: 'a', to: 'b', messages: [{ order: '1', label: 'COM_h' }] }],
      },
    }),
    mark: 'COM_h',
    arrow: (html) => {
      const a = messageArrow(html, '1');
      expect(a.y1, '가로 화살표').toBe(a.y2);
      return { axis: 'y', at: a.y1, width: 1.2 };
    },
  },
  {
    name: 'CommunicationDiagram 세로 링크',
    el: createElement(CommunicationDiagram, {
      data: {
        objects: [
          { id: 'a', x: 20, y: 40, width: 140, height: 50, classifier: 'A' },
          { id: 'c', x: 20, y: 240, width: 140, height: 50, classifier: 'C' },
        ],
        links: [{ id: 'l1', from: 'a', to: 'c', messages: [{ order: '1', label: 'COM_v' }] }],
      },
    }),
    mark: 'COM_v',
    arrow: (html) => {
      const a = messageArrow(html, '1');
      expect(a.x1, '세로 화살표').toBe(a.x2);
      return { axis: 'x', at: a.x1, width: 1.2 };
    },
  },
];

/** 글자를 담은 EdgeLabel 뿌리의 바탕 상자 — 글자가 EdgeLabel 밖이면 null */
function labelBox(html: string, mark: string) {
  const m = new RegExp(`>[^<]*${mark}`).exec(html);
  if (!m) return null;
  const root = html.lastIndexOf('data-bbangto-viz-edge-label', m.index);
  if (root < 0 || html.slice(root, m.index).includes('</g>')) return null;
  const rect = html.slice(root, m.index).match(/<rect([^>]*)>/);
  if (!rect) return null;
  const n = (a: string) => Number(rect[1].match(new RegExp(`\\b${a}="([^"]+)"`))![1]);
  return { x: n('x'), y: n('y'), width: n('width'), height: n('height') };
}

describe('카탈로그 가이드 — 메시지 이름 상자는 화살표와 겹치지 않는다 (KAN-090)', () => {
  it('카탈로그는 30종이고 모두 EdgeLabel wrapper 를 등록한다', () => {
    expect(vizStyleGuideCatalog).toHaveLength(30);
    expect(vizStyleGuideCatalog.filter((g) => !g.wrapperComponents?.EdgeLabel).map((g) => g.name)).toEqual([]);
  });

  it.each(CASES.map((c) => c.name))('%s', (name) => {
    const c = CASES.find((x) => x.name === name)!;
    const wrong = vizStyleGuideCatalog.flatMap((g) => {
      const html = renderToStaticMarkup(
        createElement(VisualizationStyleGuideProvider, { styleGuide: g, fonts: 'none' } as never, c.el),
      );
      const box = labelBox(html, c.mark);
      if (!box) return [`${g.name}: 라벨이 EdgeLabel 밖`];
      const a = c.arrow(html);
      const edge = a.axis === 'y' ? box.y + box.height : box.x + box.width;
      const limit = a.at - a.width / 2;
      return edge <= limit + 1e-9 ? [] : [`${g.name}: 상자 ${a.axis === 'y' ? '아래' : '오른'} 끝 ${edge} > 화살표 가장자리 ${limit}`];
    });
    expect(wrong).toEqual([]);
  });
});
