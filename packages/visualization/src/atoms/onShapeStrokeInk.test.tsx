import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { IndexBadge } from './IndexBadge';
import { MilestoneMarker } from './MilestoneMarker';
import { VsDivider } from './VsDivider';
import { vvar } from '../tokens/contract';

// KAN-084 — 진한 면(도형 선 색 shape.stroke 로 칠한 면) 위 글자는 `--bbangto-viz-on-shape-stroke` 를 읽는다.
// 세 부품은 그 자리에서 글자색을 따로 계산해서, 가이드가 `on.shape.stroke` 에 글자색을 적어도 세 부품만 다른 색이었다
// (KAN-083 검토 3번). 변수는 가이드 값을 먼저 보고, 없으면 같은 규칙(4.5:1)으로 계산한 값이다.

const ON = vvar('on', 'shape', 'stroke');
const BG = vvar('canvas', 'bg');

/** 글자(<text>)마다 칠한 색 */
function textFills(el: React.ReactElement): string[] {
  const html = renderToStaticMarkup(<svg>{el}</svg>);
  return [...html.matchAll(/<text[^>]*style="fill:([^";]+)/g)].map((m) => m[1]);
}

describe('진한 면 위 글자색 — 세 부품이 --bbangto-viz-on-shape-stroke 를 읽는다 (KAN-084)', () => {
  it('IndexBadge — 기본 배지 위 번호', () => {
    expect(textFills(<IndexBadge cx={20} cy={20} index={1} />)).toEqual([ON]);
  });

  it('MilestoneMarker — 기본 알약 위 기간 글자', () => {
    expect(textFills(<MilestoneMarker x={40} y={40} period="2026 Q1" />)).toEqual([ON]);
  });

  it('VsDivider — 가운데 원 위 VS 글자', () => {
    expect(textFills(<VsDivider x={40} y1={0} y2={120} />)).toEqual([ON]);
  });

  it('색을 넘기면 지금처럼 — 배지 · 알약은 캔버스 바탕색, 배지 textFill 은 그 값', () => {
    expect(textFills(<IndexBadge cx={20} cy={20} index={1} fill="#123456" />)).toEqual([BG]);
    expect(textFills(<IndexBadge cx={20} cy={20} index={1} fill="#123456" textFill="#ABCDEF" />)).toEqual(['#ABCDEF']);
    expect(textFills(<MilestoneMarker x={40} y={40} period="2026 Q1" fill="#123456" />)).toEqual([BG]);
  });
});
