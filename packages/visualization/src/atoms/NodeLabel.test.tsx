import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { NodeLabel } from './NodeLabel';

const texts = (el: React.ReactElement) =>
  [...renderToStaticMarkup(<svg>{el}</svg>).matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);

describe('NodeLabel — 글자 단위로 나눈 한글 어절을 「빠졌다」고 보지 않는다 (KAN-080)', () => {
  it('세로 여유가 넉넉하면 말줄임이 붙지 않는다', () => {
    // 폭 90 에서 「데이터베이스연동모듈」은 공백이 없어 글자 단위로 나뉜다. 높이는 다섯 줄 넘게 넉넉하다.
    const shown = texts(<NodeLabel x={0} y={60} width={90} height={120} title="결제 데이터베이스연동모듈" maxLines={9} />);
    expect(shown.some((t) => t.includes('…'))).toBe(false);
    expect(shown.join('').replace(/\s/g, '')).toBe('결제데이터베이스연동모듈');
  });

  it('세로 여유가 모자라 줄을 줄이면 여전히 말줄임을 붙인다', () => {
    const shown = texts(<NodeLabel x={0} y={20} width={90} height={40} title="결제 데이터베이스연동모듈" maxLines={9} />);
    expect(shown.at(-1)!.endsWith('…')).toBe(true);
  });
});
