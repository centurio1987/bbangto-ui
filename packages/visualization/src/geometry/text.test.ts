import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { estimateWidth, textWidth, truncateText, wrapText } from './text';
import { edgeLabelBox, labelTextWidth } from '../atoms/EdgeLabel';

/**
 * 글자 폭 어림 — 상류 이슈 P10(KAN-080 S1).
 *
 * 한글 · 한자 · 가나는 한 글자가 글자 크기만큼(1em) 차지하는 전각 글자다. 예전 계산은 모든 글자를 0.55em 으로 세어
 * 한글 라벨의 상자와 바탕이 글자보다 좁게 잡혔고, 공백 없는 한글 어절은 줄을 바꾸지 못했다.
 * 라틴 글자의 값은 바꾸지 않는다 — 이 카드는 한글 쪽의 과소 어림만 고친다.
 */
describe('textWidth — 문자 종류를 보는 글자 폭', () => {
  it('한글 · 한자 · 가나 한 글자는 1em 이다', () => {
    expect(textWidth('가나다', 10)).toBe(30);
    expect(textWidth('데이터베이스', 12)).toBe(72);
    expect(textWidth('漢字', 10)).toBe(20);
    expect(textWidth('かな', 10)).toBe(20);
    expect(textWidth('カナ', 10)).toBe(20);
    // 한글 자모(호환 자모)도 전각이다
    expect(textWidth('ㄱㅏ', 10)).toBe(20);
  });

  it('라틴 글자는 예전 값 그대로다 — 비례 0.55em · 고정폭 0.6em', () => {
    expect(textWidth('abc', 10)).toBeCloseTo(16.5);
    expect(textWidth('abc', 10, true)).toBeCloseTo(18);
  });

  it('섞인 글은 글자마다 센다', () => {
    // 한글 2자(20) + 라틴 3자(16.5)
    expect(textWidth('API게이', 10)).toBeCloseTo(16.5 + 20);
  });

  it('고정폭 서체에서도 한글은 1em 이다 — 고정폭 서체에 한글이 없어 제목 서체가 그린다', () => {
    expect(textWidth('가', 10, true)).toBe(10);
  });
});

describe('estimateWidth — 넘침 가드용 어림(여유분 포함)', () => {
  it('라틴 글은 예전 값과 같다', () => {
    expect(estimateWidth('abc', 10)).toBeCloseTo(16.5 + 10);
    expect(estimateWidth('abc', 10, true)).toBeCloseTo(18);
  });

  it('한글 글은 글자 폭에 여유분 1em 을 더한다 — 「데이터베이스」는 예전 4.3em 이 아니라 7em', () => {
    expect(estimateWidth('데이터베이스', 10)).toBe(70);
  });
});

describe('wrapText — 공백 없는 한글 어절도 줄을 바꾼다', () => {
  const fits = (lines: string[], max: number, fs: number) =>
    lines.every((l) => estimateWidth(l, fs) <= max || [...l].length === 1);

  it('폭을 넘는 어절을 글자 단위로 나누고, 글자를 잃지 않는다', () => {
    const word = '결제서비스데이터베이스연동모듈';
    const lines = wrapText(word, 60, 10);
    expect(lines.length).toBeGreaterThan(1);
    expect(lines.join('')).toBe(word);
    expect(fits(lines, 60, 10)).toBe(true);
  });

  it('공백이 있는 글은 공백에서 먼저 나누고, 넘치는 어절만 글자 단위로 나눈다', () => {
    const lines = wrapText('주문 결제서비스데이터베이스연동모듈 확인', 80, 10);
    expect(lines[0]).toBe('주문');
    expect(lines.join('').replace(/\s/g, '')).toBe('주문결제서비스데이터베이스연동모듈확인');
    expect(fits(lines, 80, 10)).toBe(true);
  });

  it('라틴 글의 줄바꿈은 예전과 같다 — 공백에서만 나눈다', () => {
    // alpha beta = 10자 × 5.5 + 10 = 65 ≤ 70, gamma delta = 11자 → 70.5 > 70
    expect(wrapText('alpha beta gamma delta', 70, 10)).toEqual(['alpha beta', 'gamma', 'delta']);
  });

  it('maxLines 를 넘지 않는다', () => {
    expect(wrapText('가나다라마바사아자차카타파하', 40, 10, false, 2).length).toBeLessThanOrEqual(2);
  });
});

describe('truncateText — 한글 폭으로 자른다', () => {
  it('자른 결과의 어림이 최대 폭을 넘지 않는다', () => {
    const t = truncateText('가나다라마바사', 50, 10);
    expect(t.endsWith('…')).toBe(true);
    expect(estimateWidth(t, 10)).toBeLessThanOrEqual(50);
  });
});

describe('폭 계산은 한 곳에서 — 연결선 라벨도 같은 함수를 쓴다', () => {
  // 연결선 라벨 바탕은 라틴을 0.6em(고정폭 비율)으로 넉넉히 잡는다 — 섞인 라벨의 대문자가 0.55em 을 넘어도 선이 비치지 않게.
  // KAN-082 가 `templates/edgeLabels.test.tsx` 에서 고정한 값이다.
  const samples = ['createOrder()', '주문 생성', 'HTTP 요청', '注文処理', 'PENDING', 'API Gateway 게이트웨이'];

  it('labelTextWidth 는 textWidth 와 같은 값을 낸다', () => {
    for (const s of samples) {
      expect({ s, w: labelTextWidth(s, 11) }).toEqual({ s, w: textWidth(s, 11, true) });
    }
  });

  it('edgeLabelBox 의 폭은 가장 긴 줄의 textWidth + 안쪽 여백이다', () => {
    const box = edgeLabelBox('주문 생성\nPOST /orders', 11, 3);
    const widest = Math.max(textWidth('주문 생성', 11, true), textWidth('POST /orders', 11, true));
    expect(box.width).toBeCloseTo(widest + 6);
  });
});

describe('정적 검사 — text.ts 밖에서 글자 수로 폭을 세지 않는다', () => {
  const SRC = join(__dirname, '..');
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((name) => {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) return walk(p);
      return /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name) ? [p] : [];
    });
  // 「글자 수 × 수(또는 글자 크기)」와, 글자마다 문자 번호를 보는 폭 계산. 줄 수 × 줄 높이 같은 것은 걸리지 않는다.
  const PATTERNS: { name: string; re: RegExp }[] = [
    { name: '글자 수 × 상수', re: /\.length\s*\*\s*(?:\d|fontSize\b|fs\b|[A-Z_]*FS\b)/ },
    { name: '글자마다 문자 번호로 폭 세기', re: /codePointAt/ },
  ];

  it('걸리는 곳이 없다', () => {
    const hits: string[] = [];
    for (const file of walk(SRC)) {
      const rel = relative(SRC, file);
      if (rel === join('geometry', 'text.ts')) continue;
      readFileSync(file, 'utf8')
        .split('\n')
        .forEach((line, i) => {
          for (const { name, re } of PATTERNS) if (re.test(line)) hits.push(`${rel}:${i + 1} ${name} — ${line.trim()}`);
        });
    }
    expect(hits).toEqual([]);
  });
});
