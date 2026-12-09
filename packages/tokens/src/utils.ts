import type { BbangtoFoundation, DeepPartial } from './types';
import { TEXT_TOKEN_COLORS } from './contract';

/**
 * Deep merges a partial theme override into a base theme.
 */
export function mergeFoundation(
  base: BbangtoFoundation,
  overrides: DeepPartial<BbangtoFoundation>,
): BbangtoFoundation {
  function deepMerge<T extends Record<string, unknown>>(
    target: T,
    source: Record<string, unknown>,
  ): T {
    const result = { ...target };

    for (const key of Object.keys(source)) {
      const sourceVal = source[key];
      const targetVal = (target as Record<string, unknown>)[key];

      if (
        sourceVal !== null &&
        sourceVal !== undefined &&
        typeof sourceVal === 'object' &&
        !Array.isArray(sourceVal) &&
        targetVal !== null &&
        targetVal !== undefined &&
        typeof targetVal === 'object' &&
        !Array.isArray(targetVal)
      ) {
        (result as Record<string, unknown>)[key] = deepMerge(
          targetVal as Record<string, unknown>,
          sourceVal as Record<string, unknown>,
        );
      } else if (sourceVal !== undefined) {
        (result as Record<string, unknown>)[key] = sourceVal;
      }
    }

    return result;
  }

  const merged = deepMerge(
    base as unknown as Record<string, unknown>,
    overrides as unknown as Record<string, unknown>,
  ) as unknown as BbangtoFoundation;

  // 화면 위 글자 `text` 는 base 가 4.5:1 에 못 미칠 때 base 를 옮겨 둔 값이다. 덮어쓰기가 base 만 바꾸면 바탕
  // foundation 의 text 는 옛 base 에서 나온 값이라 남기지 않는다 — 지우면 CSS 변수를 낼 때 새 base 로 채워져,
  // text 가 생기기 전처럼 base 를 바꾸면 outline 글자도 바뀐다. (KAN-093)
  const sem = overrides.semantic as Record<string, { base?: string; text?: string } | undefined> | undefined;
  for (const c of TEXT_TOKEN_COLORS) {
    const o = sem?.[c];
    if (o?.base === undefined || o.text !== undefined) continue;
    const swatch = (merged.semantic as unknown as Record<string, Record<string, unknown>>)[c];
    if (swatch && 'text' in swatch) delete swatch.text;
  }
  return merged;
}
