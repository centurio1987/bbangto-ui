/**
 * pageTextContrast.test.ts — **화면 위 글자 대비 게이트** (KAN-093).
 *
 * core 의 outline · ghost · link · neon 버튼은 바탕을 칠하지 않고 화면 위에 그 색으로 글자를 쓴다. 그 글자가 화면
 * 바탕 · 카드 바탕 위에서, 그리고 outline · ghost 가 마우스를 올렸을 때 깔리는 subtle 바탕 위에서 4.5:1(WCAG 1.4.3
 * 본문 글자 AA)이 안 되면 그 foundation 을 고른 사용자는 버튼 글자를 읽기 어렵다. 이 게이트가 확장 foundation 76개
 * 전부의 네 버튼 × 다섯 색 × 상태 × 바탕을 잰다.
 *
 * 잴 짝과 규칙은 tokens 의 `PAGE_TEXT_TOKENS` · `pageTextContrast` 하나다 — Button 의 네 버튼도 같은 표를 읽는다.
 * 네 색의 글자는 화면 위 글자 토큰 `<색>.text` 이고, 없으면 `base` 를 잰다(CSS 변수도 그렇게 채운다).
 * style guide 색 스킴과 core base 3종은 같은 함수로 `packages/style-guide-catalog/src/accessibility.test.ts` 가 잰다
 * (이 패키지는 core 를 가져올 수 없다).
 */
import { describe, it, expect } from 'vitest';
import { pageTextContrast, PAGE_TEXT_CONTRAST_MIN } from '@centurio1987/bbangto-ui-tokens';
import type { BbangtoFoundation } from '@centurio1987/bbangto-ui-tokens';
import { foundationCatalog } from './index';

const surfaceName = { base: '화면', elevated: '카드' } as const;

/**
 * 미달(또는 측정 불가) 짝을 고칠 사람이 바로 읽는 한 줄씩으로 모은다. outline 과 ghost 는 짝이 같고 link 와 neon 도
 * 같으므로, 같은 짝이 여러 버튼에서 걸리면 한 줄에 버튼 이름을 모은다.
 */
function auditFoundations(catalog: Record<string, BbangtoFoundation>): string[] {
  const out: string[] = [];
  for (const [slug, f] of Object.entries(catalog)) {
    const lines = new Map<string, string[]>();
    for (const r of pageTextContrast(f.semantic)) {
      let verdict: string | null = null;
      if (r.ratio == null) verdict = '측정 불가(색을 못 읽음)';
      else if (r.ratio + 1e-6 < PAGE_TEXT_CONTRAST_MIN) verdict = `${Math.round(r.ratio * 100) / 100}:1`;
      if (!verdict) continue;
      const key = `${r.color} ${r.state} ${surfaceName[r.surface]} 글자 ${r.fg} / 바탕 ${r.bg} — ${verdict}`;
      lines.set(key, [...(lines.get(key) ?? []), r.variant]);
    }
    for (const [key, variants] of lines) out.push(`${slug}: ${variants.join('·')} ${key}`);
  }
  return out;
}

type Swatch = { base: string; hover: string; subtle: string; foreground: string; text?: string };

/** fixture — 실제 foundation 하나를 복사해 모든 짝이 통과하는 값으로 두고, 고를 칸만 바꾼다. */
const withText = (
  over: {
    primary?: Partial<Swatch>;
    background?: Partial<{ base: string; elevated: string; sunken: string }>;
    foreground?: Partial<{ base: string }>;
  } = {},
): BbangtoFoundation => {
  const src = foundationCatalog['amber-light'];
  const pass: Swatch = { base: '#1D4ED8', hover: '#1E40AF', subtle: '#EFF6FF', foreground: '#FFFFFF' };
  const strip = <T extends object>(s: T) => {
    const { text: _drop, ...rest } = s as T & { text?: string };
    return rest;
  };
  return {
    ...src,
    semantic: {
      ...src.semantic,
      primary: { ...strip(src.semantic.primary), ...pass, ...over.primary },
      error: { ...strip(src.semantic.error), ...pass },
      success: { ...strip(src.semantic.success), ...pass },
      warning: { ...strip(src.semantic.warning), ...pass },
      background: { ...src.semantic.background, base: '#FFFFFF', elevated: '#FFFFFF', sunken: '#F3F4F6', ...over.background },
      foreground: { ...src.semantic.foreground, base: '#111111', ...over.foreground },
    },
  };
};

describe('화면 위 글자 대비 — fixture 실패 주입', () => {
  it('흰 화면 위 흰 글자는 화면 · 카드 바탕 모두에서 미달로 잡힌다', () => {
    const v = auditFoundations({ white: withText({ primary: { text: '#FFFFFF' } }) });
    expect(v).toContain('white: outline·ghost·link·neon primary rest 화면 글자 #FFFFFF / 바탕 #FFFFFF — 1:1');
    expect(v).toContain('white: outline·ghost·link·neon primary rest 카드 글자 #FFFFFF / 바탕 #FFFFFF — 1:1');
  });

  it('text 가 없으면 base 를 잰다', () => {
    const v = auditFoundations({ b: withText({ primary: { base: '#FDE68A' } }) });
    expect(v[0]).toMatch(/^b: outline·ghost·link·neon primary rest 화면 글자 #FDE68A /);
  });

  it('text 를 두면 base 가 걸려도 통과한다', () => {
    expect(auditFoundations({ t: withText({ primary: { base: '#FDE68A', text: '#1D4ED8' } }) })).toEqual([]);
  });

  it('마우스를 올렸을 때 subtle 바탕에서만 미달이면 outline · ghost 만 hover 로 잡힌다', () => {
    const v = auditFoundations({ h: withText({ primary: { subtle: '#1D4ED8' } }) });
    expect(v).toEqual([
      'h: outline·ghost primary hover 화면 글자 #1D4ED8 / 바탕 #1D4ED8 — 1:1',
      'h: outline·ghost primary hover 카드 글자 #1D4ED8 / 바탕 #1D4ED8 — 1:1',
    ]);
  });

  it('neutral 은 기본 글자색을 화면 바탕과 background.sunken 위에서 잰다', () => {
    const v = auditFoundations({ n: withText({ background: { sunken: '#222222' } }) });
    expect(v).toEqual([
      expect.stringMatching(/^n: outline·ghost neutral hover 화면 글자 #111111 \/ 바탕 #222222 — /),
      expect.stringMatching(/^n: outline·ghost neutral hover 카드 글자 #111111 \/ 바탕 #222222 — /),
    ]);
  });

  it('색을 못 읽으면 통과가 아니라 측정 불가로 잡힌다', () => {
    const v = auditFoundations({ v: withText({ primary: { text: 'var(--brand-text)' } }) });
    expect(v).toContain('v: outline·ghost·link·neon primary rest 화면 글자 var(--brand-text) / 바탕 #FFFFFF — 측정 불가(색을 못 읽음)');
  });

  it('모든 짝이 짙으면 통과한다', () => {
    expect(auditFoundations({ ok: withText() })).toEqual([]);
  });
});

describe('화면 위 글자 대비 — 실제 foundation 카탈로그', () => {
  it('확장 foundation 76개 전부 outline · ghost · link · neon 다섯 색이 화면 · 카드 바탕과 마우스 올림 바탕 위에서 4.5 이상이다', () => {
    expect(Object.keys(foundationCatalog)).toHaveLength(76);
    const violations = auditFoundations(foundationCatalog);
    expect(violations, violations.join('\n')).toEqual([]);
  });
});
