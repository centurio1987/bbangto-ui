/**
 * 글자 폭 어림 — viz 에서 글자 폭을 세는 곳은 이 파일 하나다(상류 이슈 P10, KAN-080).
 *
 * 라벨 상자 · 줄바꿈 · 말줄임 · 넘침 가드가 모두 여기서 폭을 얻는다. 파일 밖에서 「글자 수 × 상수」로 폭을 세면
 * 같은 글자를 두 곳이 다르게 재고, 한쪽만 고쳐지는 일이 되풀이된다(`text.test.ts` 의 정적 검사가 막는다).
 *
 * 한글 · 한자 · 가나처럼 한 글자가 글자 크기만큼(1em) 차지하는 전각 글자는 1em 으로 센다. 그 밖의 글자는
 * 예전 값 그대로 비례 서체 0.55em · 고정폭 서체 0.6em 이다.
 */

const MONO_CHAR_RATIO = 0.6;
const TITLE_CHAR_RATIO = 0.55;
const SAFE_PADDING = 1.0;

/**
 * 전각으로 세는 글자인가 — U+1100(한글 자모) 이상. 연결선 라벨이 KAN-082 부터 쓰던 기준과 같다. 줄표 · 말줄임표 ·
 * 화살표 같은 기호도 여기 들어간다. 비례 서체에서 이 기호들은 0.55em 보다 넓은 것이 많아, 크게 잡는 편이 글자를
 * 덜 넘친다.
 */
function isWide(cp: number): boolean {
  return cp >= 0x1100;
}

/** 글에 전각 글자가 있는가. */
export function hasWideChar(text: string): boolean {
  for (const ch of text) if (isWide(ch.codePointAt(0) ?? 0)) return true;
  return false;
}

/**
 * 글자 폭 어림(여유분 없음). 전각 글자는 1em, 그 밖은 비례 0.55em · 고정폭(`mono`) 0.6em.
 * 고정폭 서체에도 한글이 없어 한글은 다른 서체로 그려지므로, `mono` 여도 전각 글자는 1em 이다.
 */
export function textWidth(text: string, fontSize: number, mono = false): number {
  const narrow = fontSize * (mono ? MONO_CHAR_RATIO : TITLE_CHAR_RATIO);
  let w = 0;
  for (const ch of text) w += isWide(ch.codePointAt(0) ?? 0) ? fontSize : narrow;
  return w;
}

/**
 * 넘침을 막는 쪽의 어림 — 비례 서체는 `textWidth` 에 여유분 1em 을 더한다(고정폭은 더하지 않는다, 예전과 같다).
 * 줄바꿈 · 말줄임 · 상자 최소 폭이 이 값을 쓴다.
 */
export function estimateWidth(text: string, fontSize: number, mono = false): number {
  const w = textWidth(text, fontSize, mono);
  return mono ? w : w + fontSize * SAFE_PADDING;
}

/** 측정기가 받는 것 — 잴 글, 글자 크기, 고정폭 서체로 그리는가, 굵기. */
export interface TextMeasureRequest {
  text: string;
  fontSize: number;
  /** 참이면 `monoFont`, 거짓이면 `titleFont` 로 그리는 글이다. */
  mono: boolean;
  fontWeight?: number | string;
}

/**
 * 글자 폭을 실제로 재는 함수 — 서체를 아는 소비자가 `VisualizationStyleGuideProvider` 의 `measureText` 로 넘긴다
 * (브라우저의 canvas `measureText`, 서버의 글꼴 표 등). 여유분 없이 그린 폭(user unit)을 돌려준다. 넘기지 않으면
 * 이 파일의 어림을 쓴다(KAN-080).
 */
export type TextMeasurer = (req: TextMeasureRequest) => number;

/** 글 한 줄의 폭을 돌려주는 함수 — 줄바꿈 · 말줄임이 이것으로 잰다. */
export type WidthOf = (text: string) => number;

/**
 * 공백에서 줄을 나눈다. 한 어절이 폭을 넘고 전각 글자가 있으면(공백 없는 한글 어절) 글자 단위로 나눈다.
 * 라틴 어절은 예전처럼 나누지 않고 한 줄에 둔다. 한 글자는 폭을 넘어도 한 줄에 둔다.
 */
export function wrapText(
  text: string,
  maxWidth: number,
  fontSize: number,
  mono = false,
  maxLines = Infinity,
): string[] {
  return wrapTextBy(text, maxWidth, (s) => estimateWidth(s, fontSize, mono), maxLines);
}

/** `wrapText` 와 같되 폭을 `widthOf` 로 잰다 — 측정기를 받은 부품이 쓴다. */
export function wrapTextBy(text: string, maxWidth: number, widthOf: WidthOf, maxLines = Infinity): string[] {
  const fits = (s: string) => widthOf(s) <= maxWidth;
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (lines.length >= maxLines) break;
    const test = current ? `${current} ${word}` : word;
    if (fits(test)) {
      current = test;
      continue;
    }
    if (current) {
      lines.push(current);
      current = '';
      if (lines.length >= maxLines) break;
    }
    if (fits(word) || !hasWideChar(word)) {
      current = word;
      continue;
    }
    for (const ch of word) {
      const next = current + ch;
      if (current && !fits(next)) {
        lines.push(current);
        current = ch;
        if (lines.length >= maxLines) {
          current = '';
          break;
        }
      } else {
        current = next;
      }
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines.length > 0 ? lines : [''];
}

export function truncateText(
  text: string,
  maxWidth: number,
  fontSize: number,
  mono = false,
  ellipsis = '…',
): string {
  return truncateTextBy(text, maxWidth, (s) => estimateWidth(s, fontSize, mono), ellipsis);
}

/** `truncateText` 와 같되 폭을 `widthOf` 로 잰다. */
export function truncateTextBy(text: string, maxWidth: number, widthOf: WidthOf, ellipsis = '…'): string {
  if (widthOf(text) <= maxWidth) return text;
  const chars = Array.from(text);
  while (chars.length > 0 && widthOf(chars.join('') + ellipsis) > maxWidth) {
    chars.pop();
  }
  return chars.join('') + ellipsis;
}
