import { contentBox, type NodeShape } from './shapes';
import { estimateWidth, wrapTextBy, type TextMeasurer, type WidthOf } from './text';

/**
 * 내용 기반 크기 — 제목 · 부제 · 도형으로, 도형의 안쪽 상자(`contentBox`)가 글 덩어리를 사방 같은 여백으로 담는 겉 크기를
 * 낸다(KAN-080). `NodeLabel` 과 같은 값으로 잰다 — 글은 안쪽 상자 폭 - 8 에서 줄을 나누고, 줄 높이는 글자 크기 × 1.25,
 * 부제는 글자 크기 - 2 · 굵기 400 으로 한 줄이다.
 */

export interface AutoNodeSizeInput {
  title: string;
  subtitle?: string;
  /** 기본 `rect`. */
  shape?: NodeShape;
  /** 제목 글자 크기. 기본 13(`NodeLabel` 기본값). */
  fontSize?: number;
  /** 제목 굵기. 기본 700(`NodeLabel` 기본값). 측정기에 넘긴다. */
  fontWeight?: number | string;
  /** 주면 이 폭을 쓰고 높이만 정한다. */
  width?: number;
  /** 폭을 안 줄 때 겉 폭의 상한. 글이 이보다 길면 줄을 나눈다. 기본 240. 나눌 수 없는 라틴 낱말 하나가 더 길면 넘는다. */
  maxWidth?: number;
  minWidth?: number;
  minHeight?: number;
  /** 안쪽 상자와 글 덩어리 사이 여백(사방 같다). 기본 10. */
  padding?: number;
  /** 글자 폭 측정기(Provider 의 `measureText`). 없으면 어림(`estimateWidth`). */
  measure?: TextMeasurer;
}

export interface AutoNodeSize {
  width: number;
  height: number;
  /** 이 크기에서 제목이 나뉘는 줄. */
  lines: string[];
}

/** NodeLabel 이 안쪽 상자 폭에서 빼는 좌우 여유(합). */
const LABEL_INSET = 8;
const EPS = 1e-6;
const MIN_STEP = 0.25;

/**
 * 안쪽 상자가 cw × ch 이상이 되는 가장 작은 겉 크기. 폭을 주면(`fixedW`) 높이만 늘린다.
 * 안쪽 상자는 겉 크기가 커질수록 줄지 않으므로, 모자란 만큼씩 키워 아래에서 다가간다. 원처럼 한쪽만 키워서는 안쪽이
 * 안 자라는 도형(짧은 쪽이 안쪽을 정한다)은 다른 쪽도 함께 키운다.
 */
function solveOuter(shape: NodeShape, cw: number, ch: number, fixedW?: number): { w: number; h: number } {
  const cb = (w: number, h: number) => contentBox(shape, { x: 0, y: 0, width: w, height: h });
  let w = fixedW ?? cw;
  let h = ch;
  for (let i = 0; i < 400; i++) {
    const now = cb(w, h);
    const gw = cw - now.width;
    const gh = ch - now.height;
    const needW = fixedW === undefined && gw > EPS;
    const needH = gh > EPS;
    if (!needW && !needH) break;
    if (needW) {
      if (cb(w + gw, h).width - now.width < EPS) h += gw;
      w += Math.max(MIN_STEP, gw);
    }
    if (needH) {
      if (cb(w, h + gh).height - now.height < EPS) {
        if (fixedW !== undefined) break; // 폭이 정해져 더 자랄 수 없다(원 등)
        w += gh;
      }
      h += Math.max(MIN_STEP, gh);
    }
  }
  // 정수로 올린다. stadium 처럼 높이가 커지면 안쪽 폭이 주는 도형이 있어, 올린 뒤 다시 재고 모자라면 1씩 키운다.
  w = fixedW ?? Math.ceil(w);
  h = Math.ceil(h);
  for (let i = 0; i < 20; i++) {
    const now = cb(w, h);
    const needW = fixedW === undefined && cw - now.width > EPS;
    const needH = ch - now.height > EPS;
    if (!needW && !needH) break;
    if (needW) w += 1;
    if (needH) h += 1;
  }
  return { w, h };
}

export function autoNodeSize(input: AutoNodeSizeInput): AutoNodeSize {
  const {
    title,
    subtitle,
    shape = 'rect',
    fontSize = 13,
    fontWeight = 700,
    width,
    maxWidth = 240,
    minWidth = 0,
    minHeight = 0,
    padding = 10,
    measure,
  } = input;
  const lineHeight = fontSize * 1.25;
  const widthOf: WidthOf = (s) =>
    measure ? measure({ text: s, fontSize, mono: false, fontWeight }) : estimateWidth(s, fontSize);
  const subW = subtitle
    ? measure
      ? measure({ text: subtitle, fontSize: fontSize - 2, mono: false, fontWeight: 400 })
      : estimateWidth(subtitle, fontSize - 2)
    : 0;
  const extra = LABEL_INSET + 2 * padding;
  const rowsOf = (lines: string[]) => lines.length + (subtitle ? 1 : 0);

  let wrapW = Math.max(1, (width ?? maxWidth) - extra);
  let lines: string[] = [];
  let w = 0;
  let h = 0;
  for (let k = 0; k < 8; k++) {
    lines = wrapTextBy(title, wrapW, widthOf);
    const cw = Math.max(subW, ...lines.map(widthOf)) + extra;
    const ch = rowsOf(lines) * lineHeight + 2 * padding;
    ({ w, h } = solveOuter(shape, cw, ch, width));
    // 겉 폭이 넘치면(폭을 정한 경우는 안쪽 폭이 모자라면) 그 높이에서 쓸 수 있는 안쪽 폭으로 다시 나눈다.
    const limit = width ?? maxWidth;
    const room = contentBox(shape, { x: 0, y: 0, width: limit, height: h }).width - extra;
    const over = width === undefined ? w > maxWidth + EPS : room + extra < cw - EPS;
    if (!over || room >= wrapW - EPS || room < 1) break;
    wrapW = room;
  }
  return {
    width: width ?? Math.max(minWidth, w),
    height: Math.max(minHeight, h),
    lines,
  };
}
