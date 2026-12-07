import React from 'react';
import { vvar } from '../tokens/contract';
import { hasNonAsciiScript, resolveLabelFont } from '../tokens/labelFont';
import { textWidth, type TextMeasurer } from '../geometry/text';
import { useTextMeasurer } from '../styleGuide/VisualizationStyleGuideProvider';

/**
 * 라벨 상자의 어느 쪽 가운데를 (x, y) 에 맞추는가(KAN-090). 'center' 는 상자 가운데, 'bottom' 은 아래 끝 가운데라 상자가 위로만
 * 커진다. 메시지 이름처럼 화살표 위 · 옆에 붙는 라벨이 쓴다 — 가이드가 글자 크기 · 여백을 키워도 화살표 쪽 가장자리가 그대로다.
 */
export type EdgeLabelAnchor = 'center' | 'top' | 'right' | 'bottom' | 'left';

export interface EdgeLabelProps {
  x: number;
  y: number;
  label: string;
  fontSize?: number;
  fontFamily?: string;
  fill?: string;
  bgFill?: string;
  padding?: number;
  /** (x, y) 에 맞출 상자의 가장자리 가운데. 기본 'center' */
  anchor?: EdgeLabelAnchor;
}

/**
 * 라벨 글자 폭 어림 — `geometry/text.ts` 의 `textWidth` 를 고정폭 비율로 부른다(KAN-080). 한글 · 한자 · 가나는 1em,
 * 그 밖은 0.6em 이다. 섞인 라벨은 제목 서체로 그려 라틴이 0.55em 보다 넓을 수 있어(대문자 등) 0.6em 으로 넉넉히 잡는다 —
 * 바탕이 글자보다 좁으면 그 밑 선이 글자 양 끝에 비친다(KAN-082 에서 확인).
 */
export function labelTextWidth(label: string, fontSize: number): number {
  return textWidth(label, fontSize, true);
}

/**
 * EdgeLabel 이 그리는 바탕 상자의 크기 — 글자 폭 + 안쪽 여백. 글자 폭은 측정기(`measure`, Provider 의 `measureText`)가
 * 있으면 그 값, 없으면 어림(`labelTextWidth`)이다. 측정기에는 라벨을 그리는 서체(`resolveLabelFont` 와 같은 판정)를
 * 넘긴다. 라벨을 선 끝에 놓는 쪽(Edge 의 fromLabel · toLabel)이 상자가 선과 노드를 비키도록 같은 값을 쓴다.
 */
/** 여러 줄 라벨의 줄 간격(글자 크기 배수). 라벨 글에 줄바꿈(`\n`)이 있으면 줄마다 한 줄씩 그린다. */
const LINE_HEIGHT = 1.2;

export function edgeLabelBox(
  label: string,
  fontSize = 11,
  padding = 3,
  measure?: TextMeasurer,
): { width: number; height: number } {
  const lines = label.split('\n');
  const mono = !hasNonAsciiScript(label);
  const widthOf = (l: string) => (measure ? measure({ text: l, fontSize, mono }) : labelTextWidth(l, fontSize));
  return {
    width: Math.max(...lines.map(widthOf)) + padding * 2,
    height: fontSize + (lines.length - 1) * fontSize * LINE_HEIGHT + padding * 2,
  };
}

export const EdgeLabel = React.forwardRef<SVGGElement, EdgeLabelProps>(
  (
    {
      x,
      y,
      label,
      fontSize = 11,
      fontFamily,
      fill,
      bgFill,
      padding = 3,
      anchor = 'center',
    },
    ref,
  ) => {
    // 바탕이 기본(canvas.bg)이면 그 위 글자색을 쓴다(KAN-075). 바탕을 넘기면 그 면은 계산할 수 없어 연결선 색이다.
    const effectiveFill = fill ?? (bgFill === undefined ? vvar('on', 'canvas', 'bg') : vvar('edge', 'stroke'));
    const effectiveBg = bgFill ?? vvar('canvas', 'bg');
    const effectiveFont = resolveLabelFont(label, fontFamily);
    const box = edgeLabelBox(label, fontSize, padding, useTextMeasurer());
    const lines = label.split('\n');
    const step = fontSize * LINE_HEIGHT;
    // 상자 가운데 — 기준 칸에 따라 (x, y) 에서 반 상자만큼 옮긴다. 글자는 언제나 상자 가운데에 놓인다
    const cx = anchor === 'left' ? x + box.width / 2 : anchor === 'right' ? x - box.width / 2 : x;
    const cy = anchor === 'top' ? y + box.height / 2 : anchor === 'bottom' ? y - box.height / 2 : y;

    return (
      <g ref={ref} data-bbangto-viz-edge-label>
        <rect
          x={cx - box.width / 2}
          y={cy - box.height / 2}
          width={box.width}
          height={box.height}
          style={{ fill: effectiveBg, stroke: 'none' }}
          rx={2}
        />
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={effectiveFont}
          fontSize={fontSize}
          style={{ fill: effectiveFill }}
        >
          {lines.length === 1
            ? label
            : lines.map((line, i) => (
                // 줄 묶음의 가운데가 y 에 오도록 첫 줄을 위로 올리고 다음 줄부터 한 줄씩 내린다
                <tspan key={i} x={cx} dy={i === 0 ? -((lines.length - 1) * step) / 2 : step}>
                  {line}
                </tspan>
              ))}
        </text>
      </g>
    );
  },
);

EdgeLabel.displayName = 'EdgeLabel';
