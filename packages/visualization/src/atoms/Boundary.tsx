import React from 'react';
import { vvar } from '../tokens/contract';
import { resolveLabelFont } from '../tokens/labelFont';
import { useTextMeasurer, useVizFoundation } from '../styleGuide/VisualizationStyleGuideProvider';
import { edgeLabelBox } from './EdgeLabel';

export type BoundaryVariant = 'system' | 'group' | 'container';

/**
 * 경계 라벨의 배치.
 * - `on-line`(기본): 종전 배치 그대로 — 프레임 상단선에 걸친다. 대신 글자 밑의 선을 글자 폭만큼
 *   배경색으로 끊는다(기존 그림의 좌표를 움직이지 않는다).
 * - `outside`: 프레임 위 바깥으로 완전히 뺀다.
 * - `inside`: 프레임 안쪽으로 넣는다.
 */
export type BoundaryLabelPlacement = 'on-line' | 'outside' | 'inside';

export interface BoundaryProps extends React.SVGAttributes<SVGGElement> {
  x: number;
  y: number;
  width: number;
  height: number;
  label?: string;
  variant?: BoundaryVariant;
  stroke?: string;
  /** 선 두께. 적지 않으면 스타일 가이드의 `boundary.width`. */
  strokeWidth?: number | string;
  /** 대시(`stroke-dasharray` 값). 적지 않으면 스타일 가이드의 `boundary.dashPattern`(계약 스타일시트가 건다). */
  dashPattern?: string;
  /** 모서리 반지름. 적지 않으면 스타일 가이드의 `boundary.radius`. */
  radius?: number;
  labelColor?: string;
  labelFontSize?: number;
  labelFontFamily?: string;
  labelPlacement?: BoundaryLabelPlacement;
  /** `on-line`에서 글자 밑의 선을 끊을지. 기본 켬. */
  labelHalo?: boolean;
  /** 선을 끊는 색 — 기본은 캔버스 배경. 경계가 색면 위에 놓이면 그 색을 넘긴다. */
  labelHaloColor?: string;
  /** 글자 양옆으로 선을 더 끊는 폭. 기본 3. */
  labelHaloWidth?: number;
}

export const Boundary = React.forwardRef<SVGGElement, BoundaryProps>(
  (
    {
      x,
      y,
      width,
      height,
      label,
      variant = 'system',
      stroke,
      strokeWidth,
      dashPattern,
      radius,
      labelColor,
      labelFontSize = 11,
      labelFontFamily,
      labelPlacement = 'on-line',
      labelHalo = true,
      labelHaloColor,
      labelHaloWidth = 3,
      style,
      ...props
    },
    ref,
  ) => {
    const foundation = useVizFoundation();
    const effectiveStroke = stroke ?? vvar('boundary', 'stroke');
    const effectiveLabelColor = labelColor ?? vvar('boundary', 'labelColor');
    const effectiveFont = resolveLabelFont(label, labelFontFamily);
    // 두께·모서리는 라벨 위치와 선을 끊는 계산에 숫자가 필요해 foundation 값을 JS 기본값으로 쓴다(Edge 의 cornerRadius 와 같다).
    // 대시는 계산에 안 쓰이므로 계약 스타일시트가 건다 — 적은 prop 만 인라인으로 내야 소비자 스타일시트도 가이드 값을 덮는다.
    const effectiveStrokeWidth = strokeWidth ?? foundation.boundary.width;
    const effectiveRadius = radius ?? foundation.boundary.radius;

    // 라벨 y — `on-line`은 선 위에 걸친다. 나머지는 선 두께를 감안해 비킨다.
    const sw =
      typeof effectiveStrokeWidth === 'number' ? effectiveStrokeWidth : parseFloat(effectiveStrokeWidth) || 0;
    const clearGap = sw / 2 + 3;
    const labelY =
      labelPlacement === 'outside'
        ? y - labelFontSize / 2 - clearGap
        : labelPlacement === 'inside'
          ? y + labelFontSize / 2 + clearGap
          : y - labelFontSize / 2;

    // `on-line`은 글자가 선에 걸치므로 글자 폭만큼 선을 끊는다. 글자 둘레에만 배경색을 두르면 글자 사이 빈틈에
    // 대시 조각이 남아 밑줄처럼 보인다(KAN-080). 폭은 연결선 라벨과 같은 함수로 재고 1할을 더 둔다 — 왼쪽부터 쓰는 글자라
    // 어림과 실제 폭의 차이(11px 고정폭은 6.6 이 아니라 7 로 그려진다)가 오른쪽 끝에 전부 쌓인다. 글자가 경계보다 길면 경계 오른쪽 변까지만 끊는다.
    const measurer = useTextMeasurer();
    const cut = label && labelPlacement === 'on-line' && labelHalo;

    return (
      <g
        ref={ref}
        data-bbangto-viz-boundary
        data-bbangto-viz-boundary-variant={variant}
        style={style}
        {...props}
      >
        <rect
          data-viz-part="boundary"
          x={x}
          y={y}
          width={width}
          height={height}
          rx={effectiveRadius}
          ry={effectiveRadius}
          style={{
            fill: 'none',
            stroke: effectiveStroke,
            strokeWidth: effectiveStrokeWidth,
            ...(dashPattern !== undefined ? { strokeDasharray: dashPattern } : {}),
          }}
        />
        {cut && (
          <rect
            data-bbangto-viz-boundary-label-knockout
            x={x + 12 - labelHaloWidth}
            y={y - sw / 2 - 0.5}
            width={Math.min(edgeLabelBox(label, labelFontSize, 0, measurer).width * 1.1 + labelHaloWidth * 2, width - 12 + labelHaloWidth)}
            height={sw + 1}
            style={{ fill: labelHaloColor ?? vvar('canvas', 'bg') }}
          />
        )}
        {label && (
          <text
            data-bbangto-viz-boundary-label
            data-bbangto-viz-boundary-label-placement={labelPlacement}
            x={x + 12}
            y={labelY}
            dominantBaseline="central"
            fontFamily={effectiveFont}
            fontSize={labelFontSize}
            style={{ fill: effectiveLabelColor }}
          >
            {label}
          </text>
        )}
      </g>
    );
  },
);

Boundary.displayName = 'Boundary';
