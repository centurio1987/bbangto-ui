import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { EdgeLabel, edgeLabelBox } from './EdgeLabel';

// KAN-090 S1 — EdgeLabel 의 놓는 기준 칸(`anchor`).
//
// 원형은 상자 가운데를 (x, y) 에 맞춘다. 메시지 이름처럼 화살표 위나 옆에 붙는 라벨은 가이드가 글자 크기 · 여백을 키울 때
// 상자가 위아래 · 좌우로 함께 커져 화살표 쪽 가장자리가 선에 닿는다. `anchor` 는 상자의 어느 쪽 가운데를 (x, y) 에 맞출지
// 정한다 — 'bottom' 이면 아래 끝 가운데가 (x, y) 라 상자는 위로만 커진다. 넣지 않으면 'center' 로 지금과 같다.

const X = 100;
const Y = 50;
const LABEL = 'Ab';
const FONT = 10;
const PAD = 3;
const BOX = edgeLabelBox(LABEL, FONT, PAD);

type Anchor = 'center' | 'top' | 'right' | 'bottom' | 'left';

function geometry(anchor?: Anchor, label = LABEL) {
  const html = renderToStaticMarkup(
    <svg>
      <EdgeLabel x={X} y={Y} label={label} fontSize={FONT} padding={PAD} {...(anchor ? { anchor } : {})} />
    </svg>,
  );
  const num = (tag: string, a: string) => Number(html.match(new RegExp(`<${tag}[^>]*\\b${a}="([^"]+)"`))![1]);
  return { rect: { x: num('rect', 'x'), y: num('rect', 'y') }, text: { x: num('text', 'x'), y: num('text', 'y') }, html };
}

/** 기준마다 상자 왼쪽 위 모서리가 (x, y) 에서 얼마나 떨어지는가 */
const CORNER: Record<Anchor, { dx: number; dy: number }> = {
  center: { dx: -BOX.width / 2, dy: -BOX.height / 2 },
  top: { dx: -BOX.width / 2, dy: 0 },
  bottom: { dx: -BOX.width / 2, dy: -BOX.height },
  left: { dx: 0, dy: -BOX.height / 2 },
  right: { dx: -BOX.width, dy: -BOX.height / 2 },
};

describe('EdgeLabel — 놓는 기준 칸 anchor (KAN-090)', () => {
  it('넣지 않으면 가운데 — 지금과 같다', () => {
    const g = geometry();
    expect(g.rect).toEqual({ x: X - BOX.width / 2, y: Y - BOX.height / 2 });
    expect(g.text).toEqual({ x: X, y: Y });
    expect(geometry('center').html).toBe(g.html);
  });

  it.each(Object.entries(CORNER))('%s — 상자 모서리와 글자 가운데', (anchor, c) => {
    const g = geometry(anchor as Anchor);
    expect(g.rect).toEqual({ x: X + c.dx, y: Y + c.dy });
    // 글자는 언제나 상자 가운데에 놓인다
    expect(g.text).toEqual({ x: X + c.dx + BOX.width / 2, y: Y + c.dy + BOX.height / 2 });
  });

  it('여러 줄도 상자 가운데에 줄 묶음 가운데를 맞춘다', () => {
    const two = 'ab\nabcd';
    const box = edgeLabelBox(two, FONT, PAD);
    const g = geometry('bottom', two);
    expect(g.rect.y).toBe(Y - box.height);
    expect(g.text.y).toBe(Y - box.height / 2);
    // 줄마다 tspan 의 x 도 상자 가운데다
    const xs = [...g.html.matchAll(/<tspan[^>]*\bx="([^"]+)"/g)].map((m) => Number(m[1]));
    expect(xs).toEqual([X, X]);
  });
});
