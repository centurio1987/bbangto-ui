import type { BbangtoFoundation } from './types';

const PREFIX = '--bbangto';

/** 화면 위 글자 토큰 `text` 를 둘 수 있는 네 색. (KAN-093) */
export const TEXT_TOKEN_COLORS = ['primary', 'error', 'success', 'warning'] as const;

/**
 * 네 색의 `text` 가 없으면 `base` 로 채운 semantic 을 돌려준다. 원본은 고치지 않는다.
 *
 * `text` 는 선택 키라서 CSS 변수를 내는 두 함수(`foundationToStyleObject` · `foundationToCSSString`)와 화면 위 글자
 * 대비를 재는 `pageTextContrast` 가 모두 이 한 곳을 지난다. 그래서 변수가 늘 나오고(겹친 Provider 안에서 바깥
 * Provider 의 값이 새어 들지 않는다), 게이트는 버튼이 실제로 그리는 값을 잰다. 시각화 토큰도 함께 쓰는 일반 함수
 * `flattenToCSSVars` 에는 넣지 않는다. (KAN-093)
 */
export function withTextTokens<T extends object>(semantic: T): T {
  let out: Record<string, unknown> | null = null;
  for (const c of TEXT_TOKEN_COLORS) {
    const group = (semantic as Record<string, unknown>)[c];
    if (!group || typeof group !== 'object') continue;
    const swatch = group as Record<string, unknown>;
    if (typeof swatch.text === 'string' || typeof swatch.base !== 'string') continue;
    out ??= { ...(semantic as Record<string, unknown>) };
    out[c] = { ...swatch, text: swatch.base };
  }
  return (out ?? semantic) as T;
}

/** foundation 의 CSS 변수 — `text` 를 채운 뒤 펼친다. */
function foundationVars(theme: BbangtoFoundation): Record<string, string> {
  const filled = theme.semantic ? { ...theme, semantic: withTextTokens(theme.semantic) } : theme;
  return flattenToCSSVars(filled as unknown as Record<string, unknown>);
}

/**
 * Flattens a nested theme object into CSS custom property name-value pairs.
 * e.g., { semantic: { background: { base: '#fff' } } }
 * becomes { '--bbangto-semantic-background-base': '#fff' }
 */
export function flattenToCSSVars(
  obj: Record<string, unknown>,
  prefix: string = PREFIX,
): Record<string, string> {
  const result: Record<string, string> = {};

  function recurse(current: unknown, path: string): void {
    if (current === null || current === undefined) return;

    if (typeof current === 'string' || typeof current === 'number') {
      result[path] = String(current);
      return;
    }

    if (typeof current === 'object' && !Array.isArray(current)) {
      for (const [key, value] of Object.entries(current as Record<string, unknown>)) {
        // Skip metadata fields
        if (key === 'name' || key === 'description') continue;
        const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
        recurse(value, `${path}-${cssKey}`);
      }
    }
  }

  recurse(obj, prefix);
  return result;
}

/**
 * Generates a CSS string with all custom properties from a theme.
 */
export function foundationToCSSString(theme: BbangtoFoundation): string {
  const vars = foundationVars(theme);
  const lines = Object.entries(vars)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join('\n');
  return lines;
}

/**
 * Generates a React-compatible style object from a theme.
 */
export function foundationToStyleObject(theme: BbangtoFoundation): Record<string, string> {
  return foundationVars(theme);
}

/**
 * Returns the CSS variable reference string for use in stylesheets.
 * e.g., cssVar('semantic', 'background', 'base') => 'var(--bbangto-semantic-background-base)'
 */
export function cssVar(...path: string[]): string {
  const cssPath = path
    .map((p) => p.replace(/([A-Z])/g, '-$1').toLowerCase())
    .join('-');
  return `var(${PREFIX}-${cssPath})`;
}
