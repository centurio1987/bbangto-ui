import { describe, expect, it } from 'vitest';
import { autoNodeSize } from './nodeSize';
import { contentBox, type NodeShape } from './shapes';
import { estimateWidth } from './text';

/**
 * 내용 기반 크기 — KAN-080 S4.
 *
 * 제목 · 부제 · 도형을 받아, 도형의 안쪽 상자(`contentBox`)가 글 덩어리를 사방 같은 여백(`padding`)으로 담는 겉 크기를
 * 낸다. 소비자가 노드마다 높이를 눈대중으로 고르거나(`h` 를 손으로 줌) 자기 중간층에서 `contentBox` 를 거꾸로 푸는
 * 일을 대신한다. NodeLabel 이 글을 안쪽 상자 폭 - 8 로 나누고 줄 높이 1.25em 으로 쌓으므로 같은 값으로 잰다.
 */

const FS = 13;
const LH = FS * 1.25;
const PAD = 10;

const SHAPES: NodeShape[] = [
  'rect',
  'rounded',
  'stadium',
  'circle',
  'ellipse',
  'diamond',
  'hexagon',
  'parallelogram',
  'trapezoid',
  'cylinder',
  'cube',
  'folder',
  'subroutine',
  'doubleCircle',
];

function fitsContent(shape: NodeShape, title: string, subtitle?: string) {
  const s = autoNodeSize({ title, subtitle, shape });
  const cb = contentBox(shape, { x: 0, y: 0, width: s.width, height: s.height });
  const lineW = Math.max(...s.lines.map((l) => estimateWidth(l, FS)), subtitle ? estimateWidth(subtitle, FS - 2) : 0);
  const rows = s.lines.length + (subtitle ? 1 : 0);
  return {
    shape,
    wide: cb.width + 1e-6 >= lineW + 8 + 2 * PAD,
    tall: cb.height + 1e-6 >= rows * LH + 2 * PAD,
  };
}

describe('autoNodeSize — 도형의 안쪽 상자가 글 덩어리와 여백을 담는다', () => {
  it.each(SHAPES)('%s', (shape) => {
    expect(fitsContent(shape, '결제 서비스 데이터베이스 연동', 'PostgreSQL 16')).toEqual({ shape, wide: true, tall: true });
    expect(fitsContent(shape, 'API Gateway')).toEqual({ shape, wide: true, tall: true });
  });
});

describe('autoNodeSize — 같은 여백', () => {
  it('사각형은 한 줄이면 높이가 줄 높이 + 여백 둘이다(올림 1 이내)', () => {
    const s = autoNodeSize({ title: 'API Gateway' });
    expect(s.lines).toEqual(['API Gateway']);
    expect(s.height - (LH + 2 * PAD)).toBeGreaterThanOrEqual(0);
    expect(s.height - (LH + 2 * PAD)).toBeLessThan(1);
  });

  it('줄이 늘면 높이도 늘어난 줄 수 × 줄 높이만큼 는다 — 여백은 그대로', () => {
    const one = autoNodeSize({ title: '주문', width: 120 });
    const more = autoNodeSize({ title: '주문 결제 서비스 연동 모듈', width: 120 });
    const added = more.lines.length - one.lines.length;
    expect(added).toBeGreaterThan(0);
    expect(Math.abs(more.height - one.height - added * LH)).toBeLessThan(1);
  });
});

describe('autoNodeSize — 폭', () => {
  it('폭을 주면 그 폭을 쓰고 높이만 정한다', () => {
    const s = autoNodeSize({ title: '결제 서비스 데이터베이스 연동 모듈', width: 140 });
    expect(s.width).toBe(140);
    expect(s.lines.length).toBeGreaterThan(1);
  });

  it('폭을 안 주면 한 줄 폭에 맞추되 maxWidth 를 넘으면 줄을 나눈다', () => {
    const short = autoNodeSize({ title: '주문' });
    const long = autoNodeSize({ title: '결제 서비스 데이터베이스 연동 모듈 확인 절차', maxWidth: 200 });
    expect(short.width).toBeLessThan(100);
    expect(long.width).toBeLessThanOrEqual(200);
    expect(long.lines.length).toBeGreaterThan(1);
  });

  it('minWidth · minHeight 보다 작게 내지 않는다', () => {
    const s = autoNodeSize({ title: 'A', minWidth: 90, minHeight: 50 });
    expect(s.width).toBe(90);
    expect(s.height).toBe(50);
  });

  it('공백 없는 한글 어절도 maxWidth 안에서 나눈다', () => {
    const s = autoNodeSize({ title: '결제서비스데이터베이스연동모듈확인절차', maxWidth: 160 });
    expect(s.width).toBeLessThanOrEqual(160);
    expect(s.lines.join('')).toBe('결제서비스데이터베이스연동모듈확인절차');
  });
});

describe('autoNodeSize — 측정기', () => {
  it('측정기를 주면 그 값으로 잰다', () => {
    const plain = autoNodeSize({ title: 'Order' });
    const measured = autoNodeSize({ title: 'Order', measure: ({ text }) => text.length * 30 });
    expect(measured.width).toBeGreaterThan(plain.width);
    // 150(글) + 8 + 20(여백)
    expect(measured.width).toBe(178);
  });
});
