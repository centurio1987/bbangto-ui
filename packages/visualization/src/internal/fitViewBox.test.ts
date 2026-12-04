import { describe, expect, it } from 'vitest';
import { fitViewBox } from './fitViewBox';

describe('fitViewBox — 노드와 범례를 다 담는 viewBox(KAN-080)', () => {
  const a = { x: 40, y: 10, width: 100, height: 60 };
  const b = { x: 10, y: 200, width: 50, height: 40 };

  it('원점에서 가장 먼 오른쪽 · 아래까지 여백을 더한다', () => {
    expect(fitViewBox([a, b], null, 20)).toBe('0 0 160 260');
    expect(fitViewBox([a, b], null, 30)).toBe('0 0 160 270');
  });

  it('범례가 더 멀면 범례까지 담는다', () => {
    expect(fitViewBox([a, b], { x: 40, y: 256, width: 300, height: 30 }, 20)).toBe('0 0 360 306');
  });

  it('모두 원점 바깥(음수)이어도 크기는 여백보다 작아지지 않는다', () => {
    expect(fitViewBox([{ x: -200, y: -200, width: 50, height: 50 }], null, 20)).toBe('0 0 20 20');
  });
});
