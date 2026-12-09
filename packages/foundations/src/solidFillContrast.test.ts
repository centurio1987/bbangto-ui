/**
 * solidFillContrast.test.ts — **solid 버튼 글자 대비 게이트** (KAN-092).
 *
 * core 의 solid 버튼은 색마다 그 색의 바탕 위에 그 색의 글자를 쓴다(neutral 은 기본 글자색 바탕 위 반전 글자).
 * 그 짝이 쉴 때나 마우스를 올렸을 때 4.5:1(WCAG 1.4.3 본문 글자 AA)이 안 되면 그 foundation 을 고른 사용자는 버튼
 * 글자를 읽기 어렵다. 이 게이트가 확장 foundation 76개 전부의 다섯 색 × 두 상태를 잰다.
 *
 * 잴 짝과 규칙은 tokens 의 `SOLID_FILL_TOKENS` · `solidFillContrast` 하나다 — Button 의 solid 처리도 같은 표를 읽는다.
 * style guide 색 스킴과 core base 3종은 같은 함수로 `packages/style-guide-catalog/src/accessibility.test.ts` 가 잰다
 * (이 패키지는 core 를 가져올 수 없다).
 */
import { describe, it, expect } from 'vitest';
import { solidFillContrast, SOLID_FILL_CONTRAST_MIN } from '@centurio1987/bbangto-ui-tokens';
import type { BbangtoFoundation } from '@centurio1987/bbangto-ui-tokens';
import { foundationCatalog } from './index';

/** 미달(또는 측정 불가) 짝을 고칠 사람이 바로 읽는 한 줄씩으로 모은다. */
function auditFoundations(catalog: Record<string, BbangtoFoundation>): string[] {
  const out: string[] = [];
  for (const [slug, f] of Object.entries(catalog)) {
    for (const r of solidFillContrast(f.semantic)) {
      const pair = `${slug}: ${r.color} ${r.state} 글자 ${r.fg} / 바탕 ${r.bg}`;
      if (r.ratio == null) out.push(`${pair} — 측정 불가(색을 못 읽음)`);
      else if (r.ratio + 1e-6 < SOLID_FILL_CONTRAST_MIN) out.push(`${pair} — ${Math.round(r.ratio * 100) / 100}:1`);
    }
  }
  return out;
}

type Swatch = { base: string; hover: string; foreground: string };

/** fixture — 실제 foundation 하나를 복사해 다섯 색을 모두 통과하는 짝으로 두고, 고를 칸만 바꾼다. */
const withSolid = (over: { primary?: Partial<Swatch>; foreground?: Partial<{ base: string; muted: string; inverse: string }> } = {}): BbangtoFoundation => {
  const src = foundationCatalog['amber-light'];
  const pass: Swatch = { base: '#1D4ED8', hover: '#1E40AF', foreground: '#FFFFFF' };
  return {
    ...src,
    semantic: {
      ...src.semantic,
      primary: { ...src.semantic.primary, ...pass, ...over.primary },
      error: { ...src.semantic.error, ...pass },
      success: { ...src.semantic.success, ...pass },
      warning: { ...src.semantic.warning, ...pass },
      foreground: { ...src.semantic.foreground, base: '#111111', muted: '#333333', inverse: '#FFFFFF', ...over.foreground },
    },
  };
};

describe('solid 버튼 글자 대비 — fixture 실패 주입', () => {
  it('흰 바탕 흰 글자는 미달로 잡힌다', () => {
    expect(auditFoundations({ white: withSolid({ primary: { base: '#FFFFFF', foreground: '#FFFFFF' } }) })).toEqual([
      'white: primary rest 글자 #FFFFFF / 바탕 #FFFFFF — 1:1',
    ]);
  });

  it('마우스를 올렸을 때만 미달이어도 잡히고 상태가 hover 로 적힌다', () => {
    const v = auditFoundations({ h: withSolid({ primary: { hover: '#93C5FD' } }) });
    expect(v).toHaveLength(1);
    expect(v[0]).toMatch(/^h: primary hover /);
  });

  it('neutral 은 기본 글자색 바탕 · 반전 글자 · 마우스 올림 흐린 글자색 바탕으로 잰다', () => {
    const v = auditFoundations({ n: withSolid({ foreground: { muted: '#DDDDDD' } }) });
    expect(v).toEqual([expect.stringMatching(/^n: neutral hover 글자 #FFFFFF \/ 바탕 #DDDDDD — /)]);
  });

  it('색을 못 읽으면 통과가 아니라 측정 불가로 잡힌다', () => {
    expect(auditFoundations({ v: withSolid({ primary: { foreground: 'var(--on-brand)' } }) })).toEqual([
      'v: primary rest 글자 var(--on-brand) / 바탕 #1D4ED8 — 측정 불가(색을 못 읽음)',
      'v: primary hover 글자 var(--on-brand) / 바탕 #1E40AF — 측정 불가(색을 못 읽음)',
    ]);
  });

  it('충분히 짙은 짝은 통과한다', () => {
    expect(auditFoundations({ ok: withSolid() })).toEqual([]);
  });
});

describe('solid 버튼 글자 대비 — 실제 foundation 카탈로그', () => {
  it('확장 foundation 76개 전부 solid 다섯 색이 쉴 때 · 마우스를 올렸을 때 모두 4.5 이상이다', () => {
    expect(Object.keys(foundationCatalog)).toHaveLength(76);
    const violations = auditFoundations(foundationCatalog);
    expect(violations, violations.join('\n')).toEqual([]);
  });
});
