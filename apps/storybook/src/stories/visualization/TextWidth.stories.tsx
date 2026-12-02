import type { Meta, StoryObj } from '@storybook/react';
import { Canvas, EdgeLabel, MilestoneMarker, estimateWidth, vvar } from '@centurio1987/bbangto-ui-visualization';
import { expect } from 'storybook/test';

/**
 * 글자 폭 어림 ≥ 브라우저가 잰 실제 폭 — 상류 이슈 P10(KAN-080 S1).
 *
 * `estimateWidth` 는 노드 글자의 줄바꿈 · 말줄임과 넘침 가드가 쓰는 어림이다. 실제보다 작게 나오면 글자가 상자를
 * 넘는다. 예전 계산(모든 글자 0.55em + 여유 1em)은 한글을 절반 남짓으로 잡았다. 어림이 실제 폭 이상인지 한쪽만 본다 —
 * 기대값이 Storybook 서체에 묶이지 않게 하려는 것이다(묶음 1 문서 3항).
 *
 * 라틴 표본은 이 카드가 바꾸지 않는 쪽이라 예전 계산에서도 통과해야 한다. 대문자만 쓴 긴 라틴 글처럼 0.55em 을 넘는
 * 글은 P10 의 범위(문자 종류)가 아니라 표본에 넣지 않았다.
 */

const TITLE = vvar('typography', 'titleFont');
const MONO = vvar('typography', 'monoFont');

type Sample = { id: string; text: string; font: 'title' | 'mono'; size: number };

const SAMPLES: Sample[] = [
  { id: 'ko-db', text: '데이터베이스', font: 'title', size: 14 },
  { id: 'ko-service', text: '결제 서비스', font: 'title', size: 14 },
  { id: 'ko-long', text: '주문처리시스템연동모듈', font: 'title', size: 12 },
  { id: 'ja-kana', text: 'カタカナ と ひらがな', font: 'title', size: 13 },
  { id: 'zh-hanzi', text: '注文処理', font: 'title', size: 14 },
  { id: 'mixed', text: 'API Gateway 게이트웨이', font: 'title', size: 14 },
  { id: 'mixed-http', text: 'HTTP 요청 처리', font: 'title', size: 12 },
  { id: 'latin', text: 'Payment Service', font: 'title', size: 14 },
  { id: 'latin-mono', text: 'createOrder()', font: 'mono', size: 11 },
  { id: 'latin-mono-path', text: 'POST /orders/{id}', font: 'mono', size: 11 },
];

/** 연결선 라벨 — 바탕 상자가 글자를 덮어야 그 밑 선이 글자 양 끝에 비치지 않는다. */
const EDGE_LABELS = ['주문 생성', 'HTTP 요청', 'createOrder()', '注文処理', 'API 게이트웨이'];

/** 타임라인 기간 배지 — 굵은 글자(700)라 보통 굵기보다 넓다. 배지가 글자를 덮어야 한다. */
const PERIODS = ['2026 Q1', 'FY2026', '1분기', '상반기 출시', '2026년 3월'];

const meta = {
  title: 'VISUALIZATION/TextWidth',
  component: Canvas,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Canvas>;

export default meta;
type Story = StoryObj<typeof meta>;

export const EstimateCoversRenderedWidth: Story = {
  render: () => (
    <Canvas viewBox="0 0 640 620" width={640} height={620} title="Text width estimate">
      {SAMPLES.map((s, i) => (
        <text
          key={s.id}
          data-case={s.id}
          x={16}
          y={30 + i * 32}
          fontSize={s.size}
          style={{ fontFamily: s.font === 'title' ? TITLE : MONO }}
        >
          {s.text}
        </text>
      ))}
      {EDGE_LABELS.map((label, i) => (
        <g key={label} data-edge-case={label}>
          <EdgeLabel x={480} y={40 + i * 40} label={label} />
        </g>
      ))}
      {PERIODS.map((period, i) => (
        <g key={period} data-period-case={period}>
          <MilestoneMarker x={70 + i * 120} y={590} period={period} />
        </g>
      ))}
    </Canvas>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;

    // 1. 어림(estimateWidth) ≥ 실제 폭. 고정폭 서체가 아직 안 받아져 시스템 고정폭(0.6em 를 조금 넘는 것이 있다)으로
    //    그려져도 흔들리지 않게 1px 만 너그럽게 본다.
    const short: string[] = [];
    for (const s of SAMPLES) {
      const el = canvasElement.querySelector<SVGTextElement>(`[data-case="${s.id}"]`);
      await expect(el).not.toBeNull();
      const actual = el!.getComputedTextLength();
      const est = estimateWidth(s.text, s.size, s.font === 'mono');
      await expect(actual).toBeGreaterThan(0);
      if (est + 1 < actual) short.push(`${s.id} 「${s.text}」 어림 ${est.toFixed(1)} < 실제 ${actual.toFixed(1)}`);
    }
    await expect(short).toEqual([]);

    // 2. 연결선 라벨의 바탕 상자가 글자 폭 이상이다.
    const uncovered: string[] = [];
    for (const label of EDGE_LABELS) {
      const g = canvasElement.querySelector(`[data-edge-case="${label}"]`)!;
      const rect = g.querySelector('rect')!;
      const text = g.querySelector('text') as SVGTextElement;
      const bg = Number(rect.getAttribute('width'));
      const actual = text.getComputedTextLength();
      if (bg + 1 < actual) uncovered.push(`「${label}」 바탕 ${bg.toFixed(1)} < 글자 ${actual.toFixed(1)}`);
    }
    await expect(uncovered).toEqual([]);

    // 3. 기간 배지가 굵은 글자를 덮는다.
    const tight: string[] = [];
    for (const period of PERIODS) {
      const g = canvasElement.querySelector(`[data-period-case="${period}"]`)!;
      const badge = Number(g.querySelector('rect')!.getAttribute('width'));
      const actual = (g.querySelector('text') as SVGTextElement).getComputedTextLength();
      if (badge < actual + 4) tight.push(`「${period}」 배지 ${badge.toFixed(1)} < 글자 ${actual.toFixed(1)} + 4`);
    }
    await expect(tight).toEqual([]);
  },
};
