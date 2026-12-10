import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  parseColor,
  extractColors,
  compositeOver,
  contrastRatio,
  surfaceColors,
  focusContrast,
  flattenToCSSVars,
  FOCUS_CONTRAST_MIN,
  solidFillContrast,
  SOLID_FILL_CONTRAST_MIN,
  SOLID_FILL_TOKENS,
  pageTextContrast,
  PAGE_TEXT_CONTRAST_MIN,
  PAGE_TEXT_TOKENS,
  foundationToStyleObject,
  foundationToCSSString,
  mergeFoundation,
  type SemanticColors,
} from '@centurio1987/bbangto-ui-tokens';
import { darkFoundation, highContrastFoundation, lightFoundation } from '@centurio1987/bbangto-ui-core';
import { styleGuideCatalog } from './index';
import { motifCssOf } from './_motif';
import {
  auditContrast,
  auditFocusContrast,
  auditMotifFocusContrast,
  auditSolidFillContrast,
  auditPageTextContrast,
  motifFocusDecls,
  CONTRAST_THRESHOLDS,
  type AuditableEntry,
  type MotifAuditEntry,
} from './accessibilityAudit';

// ── fixture: fg/bg + contrastIntent만 담은 최소 AuditableEntry(캐스팅). ──
function entry(
  name: string,
  intent: 'low' | 'aa' | 'aaa' | undefined,
  fg: string,
  bg: string,
  presets?: { key: string; fg: string; bg: string }[]
): AuditableEntry {
  const found = (f: string, b: string) => ({ semantic: { foreground: { base: f }, background: { base: b } } });
  return {
    name,
    meta: intent ? ({ accessibility: { contrastIntent: intent } } as AuditableEntry['meta']) : undefined,
    foundations: found(fg, bg) as unknown as AuditableEntry['foundations'],
    foundationPresets: presets?.map((p) => ({
      key: p.key,
      label: p.key,
      foundations: found(p.fg, p.bg),
    })) as unknown as AuditableEntry['foundationPresets'],
  };
}

describe('contrast 유틸 (tokens)', () => {
  it('흑백 대비 = 21, 동색 = 1', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1);
    expect(contrastRatio('#ffffff', '#ffffff')).toBeCloseTo(1, 6);
  });

  it('대비비는 대칭이다', () => {
    expect(contrastRatio('#123456', '#abcdef')).toBeCloseTo(
      contrastRatio('#abcdef', '#123456')!,
      10
    );
  });

  it('parseColor: hex(3/4/6/8)·rgb·rgba 포맷', () => {
    expect(parseColor('#fff')).toEqual({ r: 255, g: 255, b: 255, a: 1 });
    expect(parseColor('#ff0000')).toEqual({ r: 255, g: 0, b: 0, a: 1 });
    expect(parseColor('#00000080')!.a).toBeCloseTo(128 / 255, 4);
    expect(parseColor('rgb(10, 20, 30)')).toEqual({ r: 10, g: 20, b: 30, a: 1 });
    expect(parseColor('rgba(0,0,0,0.5)')).toEqual({ r: 0, g: 0, b: 0, a: 0.5 });
    expect(parseColor('linear-gradient(#000,#fff)')).toBeNull();
    expect(parseColor('tomato')).toBeNull();
  });

  it('compositeOver: 반투명 흑을 백 위에 → 중간 회색', () => {
    const mid = compositeOver(parseColor('rgba(0,0,0,0.5)')!, { r: 255, g: 255, b: 255, a: 1 });
    expect(mid.r).toBeCloseTo(127.5, 1);
    expect(mid.a).toBe(1);
  });

  it('알파 fg는 bg 위 합성 후 대비 계산(불투명 fg보다 낮은 대비)', () => {
    const solid = contrastRatio('#000000', '#ffffff')!;
    const translucent = contrastRatio('rgba(0,0,0,0.5)', '#ffffff')!;
    expect(translucent).toBeLessThan(solid);
    expect(translucent).toBeGreaterThan(1);
  });
});

describe('CONTRAST_THRESHOLDS', () => {
  it('aa=4.5, aaa=7, low=0', () => {
    expect(CONTRAST_THRESHOLDS).toEqual({ low: 0, aa: 4.5, aaa: 7 });
  });
});

describe('auditContrast — over-claim 감지 (fixture)', () => {
  it('(a) aaa 선언·실측 ~4.5:1(<7) → below-threshold violation', () => {
    const v = auditContrast([entry('x', 'aaa', '#767676', '#ffffff')]); // #767676/white ≈ 4.54 < 7
    expect(v).toHaveLength(1);
    expect(v[0]).toMatchObject({ name: 'x', intent: 'aaa', reason: 'below-threshold' });
    expect(v[0].measured).toBeLessThan(7);
    expect(v[0].measured).toBeGreaterThan(4.5);
  });

  it('(b) aa 선언·실측 ≥4.5 → 위반 없음', () => {
    expect(auditContrast([entry('x', 'aa', '#595959', '#ffffff')])).toEqual([]); // ≈7 ≥ 4.5
  });

  it('(c) low 선언·실측 ~2:1 → 위반 없음(무제약)', () => {
    expect(auditContrast([entry('x', 'low', '#aaaaaa', '#ffffff')])).toEqual([]);
  });

  it('(d) intent 미저작 → skip(위반 없음)', () => {
    expect(auditContrast([entry('x', undefined, '#aaaaaa', '#ffffff')])).toEqual([]);
  });

  it('(e) aa 선언·fg 파싱 불가 → unparseable-foreground violation', () => {
    const v = auditContrast([entry('x', 'aa', 'var(--nope)', '#ffffff')]);
    expect(v).toHaveLength(1);
    expect(v[0]).toMatchObject({ reason: 'unparseable-foreground', measured: null });
  });

  it('(f) aa 선언·bg 색 추출 불가(var()) → unparseable-background violation', () => {
    const v = auditContrast([entry('x', 'aa', '#000000', 'var(--page)')]);
    expect(v).toHaveLength(1);
    expect(v[0]).toMatchObject({ reason: 'unparseable-background', measured: null });
  });

  it('(i) 그라디언트 배경: 동일 톤 스톱은 통과, 밝은 스톱 섞이면 worst-case로 violation', () => {
    // 다크→다크 그라디언트 + 밝은 fg → 전 스톱 고대비 → 통과.
    const okGrad = 'radial-gradient(125% 125% at 8% 0%, #232861 0%, #0D0F24 58%)';
    expect(auditContrast([entry('ok', 'aa', '#F4F6FF', okGrad)])).toEqual([]);
    // 밝은 스톱이 섞인 그라디언트 + 밝은 fg → 그 스톱에서 저대비 → worst-case violation.
    const mixGrad = 'linear-gradient(160deg, #0D0F24 0%, #EEEEEE 100%)';
    const v = auditContrast([entry('mix', 'aa', '#F4F6FF', mixGrad)]);
    expect(v).toHaveLength(1);
    expect(v[0].reason).toBe('below-threshold');
  });

  it('(g) foundationPresets 없으면 base foundations 1개 감사', () => {
    const v = auditContrast([entry('x', 'aaa', '#767676', '#ffffff')]);
    expect(v).toHaveLength(1);
    expect(v[0].presetKey).toBe('default');
  });

  it('(h) 여러 preset 중 미달 preset만 violation', () => {
    const v = auditContrast([
      entry('x', 'aaa', '#000', '#fff', [
        { key: 'ok', fg: '#000000', bg: '#ffffff' }, // 21 ≥ 7
        { key: 'bad', fg: '#777777', bg: '#888888' }, // ~1.x < 7
      ]),
    ]);
    expect(v).toHaveLength(1);
    expect(v[0].presetKey).toBe('bad');
  });
});

describe('auditContrast — 실 카탈로그 게이트 (over-claim 방지)', () => {
  it('styleGuideCatalog에 over-claim이 없다(전 항목 선언이 실측을 만족)', () => {
    const violations = auditContrast(styleGuideCatalog);
    // 위반 시 진단을 메시지로 노출.
    expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
  });

  it('모든 preset의 base fg는 단색·bg는 색 추출 가능(그라디언트 포함, null-skip 은폐 방지)', () => {
    for (const sg of styleGuideCatalog) {
      const presets = sg.foundationPresets?.length
        ? sg.foundationPresets
        : [{ key: 'default', foundations: sg.foundations }];
      for (const p of presets) {
        expect(parseColor(p.foundations.semantic.foreground.base), `${sg.name}/${p.key} fg`).not.toBeNull();
        expect(
          extractColors(p.foundations.semantic.background.base).length,
          `${sg.name}/${p.key} bg`
        ).toBeGreaterThan(0);
      }
    }
  });
});

// ── 포커스 테두리 대비 (KAN-060) ──────────────────────────────────────────────

/** border.focus · base · elevated 만 담은 최소 semantic. */
const focusSemantic = (focus: string, base: string, elevated: string) => ({
  border: { focus },
  background: { base, elevated },
});

/** 포커스 감사용 fixture — foundationPresets 없이 base foundations 하나. */
function focusEntry(name: string, focus: string, base: string, elevated = base): AuditableEntry {
  return {
    name,
    foundations: { semantic: focusSemantic(focus, base, elevated) } as unknown as AuditableEntry['foundations'],
  };
}

/** 위반 목록을 고칠 사람이 바로 읽는 한 줄씩으로. */
const describeFocus = (v: ReturnType<typeof auditFocusContrast>) =>
  v.map((x) => `${x.name}/${x.presetKey}: border.focus ${x.focus} — ${x.measured ?? '측정 불가'}:1 (${x.against ?? x.reason})`).join('\n');

describe('surfaceColors · focusContrast (tokens)', () => {
  it('하한은 WCAG 1.4.11 의 3:1', () => {
    expect(FOCUS_CONTRAST_MIN).toBe(3);
  });

  it('반투명 elevated 는 흰색이 아니라 base 위에 합성한다', () => {
    const s = surfaceColors({ base: '#0D0F24', elevated: 'rgba(255,255,255,0.08)' });
    expect(s.base).toHaveLength(1);
    expect(s.elevated).toHaveLength(1);
    // 어두운 base 위 8% 흰색 → 여전히 어둡다(흰색 위였다면 255 가 된다).
    expect(s.elevated[0].r).toBeLessThan(40);
    expect(s.elevated[0].a).toBe(1);
  });

  it('반투명 elevated 를 그라디언트 base 의 스톱마다 합성한다', () => {
    const s = surfaceColors({
      base: 'linear-gradient(180deg, #101010 0%, #303030 100%)',
      elevated: 'rgba(255,255,255,0.1)',
    });
    expect(s.base).toHaveLength(2);
    expect(s.elevated).toHaveLength(2);
  });

  it('노랑 포커스 + 흰 배경 → 3:1 미달, 자리는 base', () => {
    const fc = focusContrast(focusSemantic('#FAFF69', '#FFFFFF', '#FFFFFF'))!;
    expect(fc.ratio).toBeLessThan(1.1);
    expect(fc.against).toBe('base');
  });

  it('base 는 통과하고 elevated 만 미달이면 자리는 elevated', () => {
    // 진한 파랑 포커스: 흰 base 와는 높고, 같은 파랑 계열 elevated 와는 낮다.
    const fc = focusContrast(focusSemantic('#1D4ED8', '#FFFFFF', '#2563EB'))!;
    expect(fc.ratio).toBeLessThan(FOCUS_CONTRAST_MIN);
    expect(fc.against).toBe('elevated');
  });

  it('포커스 색이나 표면 색을 못 읽으면 null', () => {
    expect(focusContrast(focusSemantic('var(--x)', '#FFFFFF', '#FFFFFF'))).toBeNull();
    expect(focusContrast(focusSemantic('#000000', 'var(--page)', '#FFFFFF'))).toBeNull();
  });
});

describe('auditFocusContrast — 미달 감지 (fixture)', () => {
  it('(a) 노랑 포커스 + 흰 배경 → below-threshold', () => {
    const v = auditFocusContrast([focusEntry('x', '#FAFF69', '#FFFFFF')]);
    expect(v).toHaveLength(1);
    expect(v[0]).toMatchObject({ name: 'x', presetKey: 'default', reason: 'below-threshold', against: 'base', required: 3 });
    expect(v[0].measured).toBeLessThan(1.1);
  });

  it('(b) 어두운 포커스 + 흰 배경 → 위반 없음', () => {
    expect(auditFocusContrast([focusEntry('x', '#1D4ED8', '#FFFFFF')])).toEqual([]);
  });

  it('(c) 반투명 elevated 를 어두운 base 위에 두면 base 위 합성으로 재서 통과한다', () => {
    // 흰색 위로 재면 #8AB4FF 대 거의 흰색 → 2:1 남짓의 거짓 미달이 난다.
    const glass = 'rgba(255,255,255,0.08)';
    expect(contrastRatio('#8AB4FF', glass)!).toBeLessThan(FOCUS_CONTRAST_MIN);
    const grad = 'radial-gradient(125% 125% at 8% 0%, #232861 0%, #0D0F24 58%)';
    expect(auditFocusContrast([focusEntry('glass', '#8AB4FF', grad, glass)])).toEqual([]);
  });

  it('(d) 그라디언트 base 는 가장 낮은 스톱으로 잰다 — 한 스톱만 미달이어도 위반', () => {
    const v = auditFocusContrast([
      focusEntry('mix', '#E9C766', 'linear-gradient(160deg, #1C1B17 0%, #FAF2DD 100%)', '#1C1B17'),
    ]);
    expect(v).toHaveLength(1);
    expect(v[0].against).toBe('base');
  });

  it('(e) 색을 못 읽으면 조용히 통과하지 않고 unparseable', () => {
    const v = auditFocusContrast([focusEntry('x', 'var(--focus)', '#FFFFFF')]);
    expect(v).toHaveLength(1);
    expect(v[0]).toMatchObject({ reason: 'unparseable', measured: null, against: null });
  });

  it('(f) contrastIntent 선언과 무관하게 본다(low 도 감사 대상)', () => {
    const e = { ...focusEntry('x', '#FAFF69', '#FFFFFF'), meta: { accessibility: { contrastIntent: 'low' } } };
    expect(auditFocusContrast([e as AuditableEntry])).toHaveLength(1);
  });
});

describe('auditFocusContrast — 실 카탈로그 게이트', () => {
  it('모든 style guide 색 스킴에서 border.focus 가 표면과 3:1 이상이다', () => {
    const violations = auditFocusContrast(styleGuideCatalog);
    expect(violations, describeFocus(violations)).toEqual([]);
  });

  it('core base foundation 3종(light·dark·high-contrast)도 3:1 이상이다', () => {
    // foundations 패키지는 core 를 가져올 수 없어(rootDir·의존) core 에 의존하는 여기서 잰다.
    const base: AuditableEntry[] = [
      { name: 'core-light', foundations: lightFoundation },
      { name: 'core-dark', foundations: darkFoundation },
      { name: 'core-high-contrast', foundations: highContrastFoundation },
    ];
    const violations = auditFocusContrast(base);
    expect(violations, describeFocus(violations)).toEqual([]);
  });
});

// ── solid 버튼 글자 대비 (KAN-092) ─────────────────────────────────────────────

type SolidSwatch = { base: string; hover: string; foreground: string };

/** 다섯 색이 모두 4.5 를 넘는 semantic 에서 고를 칸만 바꾼다. */
function solidSemantic(over: {
  primary?: Partial<SolidSwatch>;
  error?: Partial<SolidSwatch>;
  success?: Partial<SolidSwatch>;
  warning?: Partial<SolidSwatch>;
  foreground?: Partial<{ base: string; muted: string; inverse: string }>;
} = {}): SemanticColors {
  const pass: SolidSwatch = { base: '#1D4ED8', hover: '#1E40AF', foreground: '#FFFFFF' };
  return {
    primary: { ...pass, ...over.primary },
    error: { ...pass, ...over.error },
    success: { ...pass, ...over.success },
    warning: { ...pass, ...over.warning },
    foreground: { base: '#111111', muted: '#333333', subtle: '#666666', inverse: '#FFFFFF', ...over.foreground },
  } as unknown as SemanticColors;
}

describe('solidFillContrast (tokens)', () => {
  it('하한은 WCAG 1.4.3 본문 글자의 4.5:1', () => {
    expect(SOLID_FILL_CONTRAST_MIN).toBe(4.5);
  });

  it('토큰 이름 표 — 네 색은 제 묶음의 base · hover · foreground, neutral 은 글자색 짝', () => {
    for (const c of ['primary', 'error', 'success', 'warning'] as const) {
      expect(SOLID_FILL_TOKENS[c]).toEqual({ bg: [c, 'base'], hoverBg: [c, 'hover'], fg: [c, 'foreground'] });
    }
    expect(SOLID_FILL_TOKENS.neutral).toEqual({
      bg: ['foreground', 'base'],
      hoverBg: ['foreground', 'muted'],
      fg: ['foreground', 'inverse'],
    });
  });

  it('다섯 색 × 쉴 때 · 마우스 올림 = 열 줄이고, 마우스 올림은 바탕만 바뀐다', () => {
    const rows = solidFillContrast(solidSemantic({ success: { base: '#079455', hover: '#067647', foreground: '#FFFFFF' } }));
    expect(rows).toHaveLength(10);
    const rest = rows.find((r) => r.color === 'success' && r.state === 'rest')!;
    const hover = rows.find((r) => r.color === 'success' && r.state === 'hover')!;
    expect(rest).toMatchObject({ bg: '#079455', fg: '#FFFFFF' });
    expect(hover).toMatchObject({ bg: '#067647', fg: '#FFFFFF' });
    const neutral = rows.find((r) => r.color === 'neutral' && r.state === 'hover')!;
    expect(neutral).toMatchObject({ bg: '#333333', fg: '#FFFFFF' });
  });

  it('흰 바탕 흰 글자는 1.00 으로 잡힌다 (cosmonaut 의 primary)', () => {
    const rows = solidFillContrast(solidSemantic({ primary: { base: '#FFFFFF', foreground: '#FFFFFF' } }));
    const rest = rows.find((r) => r.color === 'primary' && r.state === 'rest')!;
    expect(rest.ratio).toBeCloseTo(1, 5);
  });

  it('충분히 짙은 짝은 쉴 때 · 마우스 올림 모두 4.5 이상', () => {
    for (const r of solidFillContrast(solidSemantic())) {
      expect(r.ratio, `${r.color}/${r.state}`).toBeGreaterThanOrEqual(SOLID_FILL_CONTRAST_MIN);
    }
  });

  it('색을 못 읽으면 통과가 아니라 null(측정 불가)', () => {
    const rows = solidFillContrast(solidSemantic({ warning: { base: 'var(--brand)' }, foreground: { inverse: 'currentColor' } }));
    expect(rows.find((r) => r.color === 'warning' && r.state === 'rest')!.ratio).toBeNull();
    expect(rows.find((r) => r.color === 'warning' && r.state === 'hover')!.ratio).not.toBeNull();
    expect(rows.filter((r) => r.color === 'neutral').map((r) => r.ratio)).toEqual([null, null]);
  });

  it('그라디언트 바탕은 가장 낮은 스톱으로 잰다', () => {
    const rows = solidFillContrast(
      solidSemantic({ primary: { base: 'linear-gradient(90deg, #1D4ED8 0%, #93C5FD 100%)' } }),
    );
    const rest = rows.find((r) => r.color === 'primary' && r.state === 'rest')!;
    expect(rest.ratio).toBeCloseTo(contrastRatio('#FFFFFF', '#93C5FD')!, 5);
    expect(rest.ratio!).toBeLessThan(SOLID_FILL_CONTRAST_MIN);
  });
});

/** solid 미달 목록을 고칠 사람이 바로 읽는 한 줄씩으로. */
const describeSolid = (v: ReturnType<typeof auditSolidFillContrast>) =>
  v.map((x) => `${x.name}/${x.presetKey}: ${x.color} ${x.state} 글자 ${x.fg} / 바탕 ${x.bg} — ${x.measured ?? '측정 불가'}:1`).join('\n');

const solidEntry = (name: string, semantic: SemanticColors, presets?: { key: string; semantic: SemanticColors }[]) =>
  ({
    name,
    foundations: { semantic },
    foundationPresets: presets?.map((p) => ({ key: p.key, label: p.key, foundations: { semantic: p.semantic } })),
  }) as unknown as AuditableEntry;

describe('auditSolidFillContrast — 미달 감지 (fixture)', () => {
  it('(a) 흰 바탕 흰 글자 → below-threshold, 쉴 때와 마우스 올림이 따로 잡힌다', () => {
    const v = auditSolidFillContrast([solidEntry('x', solidSemantic({ primary: { base: '#FFFFFF', hover: '#FFFFFF', foreground: '#FFFFFF' } }))]);
    expect(v.map((x) => [x.color, x.state])).toEqual([['primary', 'rest'], ['primary', 'hover']]);
    expect(v[0]).toMatchObject({ name: 'x', presetKey: 'default', reason: 'below-threshold', required: 4.5, measured: 1 });
  });

  it('(b) 다섯 색 모두 짙은 짝 → 위반 없음', () => {
    expect(auditSolidFillContrast([solidEntry('x', solidSemantic())])).toEqual([]);
  });

  it('(c) 색을 못 읽으면 조용히 통과하지 않고 unparseable', () => {
    const v = auditSolidFillContrast([solidEntry('x', solidSemantic({ error: { hover: 'var(--danger-hover)' } }))]);
    expect(v).toHaveLength(1);
    expect(v[0]).toMatchObject({ color: 'error', state: 'hover', reason: 'unparseable', measured: null });
  });

  it('(d) 색 스킴(foundationPreset)마다 따로 잰다', () => {
    const v = auditSolidFillContrast([
      solidEntry('sg', solidSemantic(), [
        { key: 'light', semantic: solidSemantic() },
        { key: 'dark', semantic: solidSemantic({ success: { base: '#4ADE80' } }) },
      ]),
    ]);
    expect(v.map((x) => `${x.presetKey} ${x.color} ${x.state}`)).toEqual(['dark success rest']);
  });

  it('(e) contrastIntent 선언과 무관하게 본다(low 도 감사 대상)', () => {
    const e = { ...solidEntry('x', solidSemantic({ warning: { base: '#FDE68A' } })), meta: { accessibility: { contrastIntent: 'low' } } };
    expect(auditSolidFillContrast([e as AuditableEntry])).toHaveLength(1);
  });
});

describe('auditSolidFillContrast — 실 카탈로그 게이트', () => {
  it('모든 style guide 색 스킴에서 solid 다섯 색이 쉴 때 · 마우스를 올렸을 때 모두 4.5 이상이다', () => {
    const violations = auditSolidFillContrast(styleGuideCatalog);
    expect(violations, describeSolid(violations)).toEqual([]);
  });

  it('core base foundation 3종(light·dark·high-contrast)도 4.5 이상이다', () => {
    const base: AuditableEntry[] = [
      { name: 'core-light', foundations: lightFoundation },
      { name: 'core-dark', foundations: darkFoundation },
      { name: 'core-high-contrast', foundations: highContrastFoundation },
    ];
    const violations = auditSolidFillContrast(base);
    expect(violations, describeSolid(violations)).toEqual([]);
  });
});

// ── 화면 위 글자 대비 — outline · ghost · link · neon (KAN-093) ────────────────────

type TextSwatch = { base: string; hover: string; subtle: string; foreground: string; text?: string };

/** 다섯 색 모두 흰 화면과 카드 위 글자로 4.5 를 넘는 semantic 에서 고를 칸만 바꾼다. */
function pageSemantic(over: {
  primary?: Partial<TextSwatch>;
  error?: Partial<TextSwatch>;
  success?: Partial<TextSwatch>;
  warning?: Partial<TextSwatch>;
  background?: Partial<{ base: string; elevated: string; sunken: string }>;
  foreground?: Partial<{ base: string }>;
} = {}): SemanticColors {
  const pass: TextSwatch = { base: '#1D4ED8', hover: '#1E40AF', subtle: '#EFF6FF', foreground: '#FFFFFF' };
  return {
    primary: { ...pass, ...over.primary },
    error: { ...pass, ...over.error },
    success: { ...pass, ...over.success },
    warning: { ...pass, ...over.warning },
    background: { base: '#FFFFFF', elevated: '#FFFFFF', sunken: '#F3F4F6', overlay: 'rgba(0,0,0,0.5)', ...over.background },
    foreground: { base: '#111111', muted: '#333333', subtle: '#666666', inverse: '#FFFFFF', ...over.foreground },
    border: { base: '#E5E7EB', muted: '#F3F4F6', strong: '#D1D5DB', focus: '#1D4ED8' },
  } as unknown as SemanticColors;
}

const pick = (
  rows: ReturnType<typeof pageTextContrast>,
  variant: string,
  color: string,
  state: 'rest' | 'hover',
  surface: 'base' | 'elevated' = 'base',
) => rows.find((r) => r.variant === variant && r.color === color && r.state === state && r.surface === surface)!;

describe('pageTextContrast (tokens)', () => {
  it('하한은 solid 와 같은 4.5:1', () => {
    expect(PAGE_TEXT_CONTRAST_MIN).toBe(4.5);
  });

  it('토큰 이름 표 — 네 색은 화면 위 글자 text, neutral 은 기본 글자색. outline · ghost 만 마우스 올림 바탕이 있다', () => {
    for (const v of ['outline', 'ghost'] as const) {
      for (const c of ['primary', 'error', 'success', 'warning'] as const) {
        expect(PAGE_TEXT_TOKENS[v][c]).toEqual({ fg: [c, 'text'], hoverBg: [c, 'subtle'] });
      }
      expect(PAGE_TEXT_TOKENS[v].neutral).toEqual({ fg: ['foreground', 'base'], hoverBg: ['background', 'sunken'] });
    }
    for (const v of ['link', 'neon'] as const) {
      for (const c of ['primary', 'error', 'success', 'warning'] as const) {
        expect(PAGE_TEXT_TOKENS[v][c]).toEqual({ fg: [c, 'text'], hoverBg: null });
      }
      expect(PAGE_TEXT_TOKENS[v].neutral).toEqual({ fg: ['foreground', 'base'], hoverBg: null });
    }
  });

  it('줄 수 — outline · ghost 는 쉴 때 · 마우스 올림, link · neon 은 쉴 때만, 모두 화면 바탕과 카드 바탕에서', () => {
    const rows = pageTextContrast(pageSemantic());
    // (outline·ghost 5색 × 2상태 + link·neon 5색 × 1상태) × 2바탕
    expect(rows).toHaveLength((2 * 5 * 2 + 2 * 5) * 2);
    expect(rows.filter((r) => r.variant === 'link' && r.state === 'hover')).toEqual([]);
  });

  it('흰 화면 위 흰 글자는 1.00 으로 잡힌다', () => {
    const rows = pageTextContrast(pageSemantic({ primary: { text: '#FFFFFF' } }));
    expect(pick(rows, 'outline', 'primary', 'rest').ratio).toBeCloseTo(1, 5);
    expect(pick(rows, 'link', 'primary', 'rest').ratio).toBeCloseTo(1, 5);
  });

  it('text 가 없으면 base 를 잰다', () => {
    const rows = pageTextContrast(pageSemantic({ warning: { base: '#FDE68A' } }));
    expect(pick(rows, 'ghost', 'warning', 'rest').fg).toBe('#FDE68A');
    expect(pick(rows, 'ghost', 'warning', 'rest').ratio!).toBeLessThan(PAGE_TEXT_CONTRAST_MIN);
  });

  it('text 가 있으면 base 가 아니라 text 를 잰다', () => {
    const rows = pageTextContrast(pageSemantic({ warning: { base: '#FDE68A', text: '#92400E' } }));
    expect(pick(rows, 'ghost', 'warning', 'rest')).toMatchObject({ fg: '#92400E' });
    expect(pick(rows, 'ghost', 'warning', 'rest').ratio!).toBeGreaterThanOrEqual(PAGE_TEXT_CONTRAST_MIN);
  });

  it('어두운 화면에서 통과하는 밝은 글자가 밝은 subtle 위 마우스 올림에서 걸린다', () => {
    const rows = pageTextContrast(
      pageSemantic({
        background: { base: '#111111', elevated: '#1F1F1F', sunken: '#000000' },
        foreground: { base: '#F5F5F5' },
        error: { text: '#FCA5A5', subtle: '#FEE4E2' },
      }),
    );
    expect(pick(rows, 'outline', 'error', 'rest').ratio!).toBeGreaterThanOrEqual(PAGE_TEXT_CONTRAST_MIN);
    const hover = pick(rows, 'outline', 'error', 'hover');
    expect(hover).toMatchObject({ fg: '#FCA5A5', bg: '#FEE4E2' });
    expect(hover.ratio!).toBeLessThan(PAGE_TEXT_CONTRAST_MIN);
  });

  it('마우스 올림 바탕이 반투명이면 그 화면 바탕 위에 합성해 잰다', () => {
    const rows = pageTextContrast(pageSemantic({ primary: { text: '#1D4ED8', subtle: 'rgba(29,78,216,0.12)' } }));
    const expected = contrastRatio('#1D4ED8', compositeOver(parseColor('rgba(29,78,216,0.12)')!, parseColor('#FFFFFF')!))!;
    expect(pick(rows, 'outline', 'primary', 'hover').ratio).toBeCloseTo(expected, 5);
  });

  it('neutral 은 기본 글자색을 화면 바탕과 background.sunken 위에서 잰다', () => {
    const rows = pageTextContrast(pageSemantic({ background: { sunken: '#111111' } }));
    expect(pick(rows, 'outline', 'neutral', 'rest')).toMatchObject({ fg: '#111111', bg: '#FFFFFF' });
    expect(pick(rows, 'ghost', 'neutral', 'hover')).toMatchObject({ fg: '#111111', bg: '#111111' });
    expect(pick(rows, 'ghost', 'neutral', 'hover').ratio).toBeCloseTo(1, 5);
  });

  it('카드 바탕(elevated)도 잰다 — 화면 바탕은 통과해도 카드 바탕에서 걸린다', () => {
    const rows = pageTextContrast(pageSemantic({ background: { elevated: '#1D4ED8' }, primary: { text: '#1D4ED8' } }));
    expect(pick(rows, 'link', 'primary', 'rest', 'base').ratio!).toBeGreaterThanOrEqual(PAGE_TEXT_CONTRAST_MIN);
    expect(pick(rows, 'link', 'primary', 'rest', 'elevated').ratio).toBeCloseTo(1, 5);
  });

  it('반투명 카드 바탕은 흰색이 아니라 화면 바탕 위에 합성한다', () => {
    const rows = pageTextContrast(
      pageSemantic({ background: { base: '#000000', elevated: 'rgba(255,255,255,0.08)' }, primary: { text: '#93C5FD' } }),
    );
    const card = compositeOver(parseColor('rgba(255,255,255,0.08)')!, parseColor('#000000')!);
    expect(pick(rows, 'link', 'primary', 'rest', 'elevated').ratio).toBeCloseTo(contrastRatio('#93C5FD', card)!, 5);
  });

  it('색을 못 읽으면 통과가 아니라 null(측정 불가)', () => {
    const rows = pageTextContrast(pageSemantic({ success: { text: 'var(--brand)' }, error: { subtle: 'currentColor' } }));
    expect(pick(rows, 'outline', 'success', 'rest').ratio).toBeNull();
    expect(pick(rows, 'outline', 'error', 'rest').ratio).not.toBeNull();
    expect(pick(rows, 'outline', 'error', 'hover').ratio).toBeNull();
  });
});

describe('화면 위 글자 토큰의 CSS 변수 (tokens)', () => {
  const textVars = (vars: Record<string, string>) =>
    Object.fromEntries(Object.entries(vars).filter(([k]) => /^--bbangto-semantic-[a-z]+-text$/.test(k)));

  it('text 가 없으면 네 색 모두 base 값으로 --bbangto-semantic-<색>-text 를 낸다', () => {
    const vars = foundationToStyleObject(lightFoundation);
    for (const c of ['primary', 'error', 'success', 'warning'] as const) {
      const sem = lightFoundation.semantic[c] as { base: string; text?: string };
      expect(vars[`--bbangto-semantic-${c}-text`]).toBe(sem.text ?? sem.base);
    }
    expect(Object.keys(textVars(vars)).sort()).toEqual([
      '--bbangto-semantic-error-text',
      '--bbangto-semantic-primary-text',
      '--bbangto-semantic-success-text',
      '--bbangto-semantic-warning-text',
    ]);
  });

  it('text 가 있으면 그 값을 낸다', () => {
    const f = { ...lightFoundation, semantic: { ...lightFoundation.semantic, primary: { ...lightFoundation.semantic.primary, text: '#123456' } } };
    expect(foundationToStyleObject(f)['--bbangto-semantic-primary-text']).toBe('#123456');
  });

  it('정적 CSS 문자열도 같은 변수를 낸다', () => {
    const css = foundationToCSSString(lightFoundation);
    for (const c of ['primary', 'error', 'success', 'warning'] as const) {
      expect(css).toContain(`--bbangto-semantic-${c}-text: `);
    }
  });

  it('일반 함수 flattenToCSSVars 는 채우지 않는다(시각화 토큰이 함께 쓴다)', () => {
    const plain = { semantic: { primary: { base: '#000000' } } };
    expect(flattenToCSSVars(plain)).toEqual({ '--bbangto-semantic-primary-base': '#000000' });
  });

  it('덮어쓰기로 base 만 바꾸면 text 도 그 base 를 따른다 — 바탕 foundation 의 text 가 남지 않는다', () => {
    const baseF = { ...lightFoundation, semantic: { ...lightFoundation.semantic, primary: { ...lightFoundation.semantic.primary, text: '#123456' } } };
    const merged = mergeFoundation(baseF, { semantic: { primary: { base: '#FF0000' } } });
    expect(foundationToStyleObject(merged)['--bbangto-semantic-primary-text']).toBe('#FF0000');
    const both = mergeFoundation(baseF, { semantic: { primary: { base: '#FF0000', text: '#AA0000' } } });
    expect(foundationToStyleObject(both)['--bbangto-semantic-primary-text']).toBe('#AA0000');
    const other = mergeFoundation(baseF, { semantic: { primary: { hover: '#00FF00' } } });
    expect(foundationToStyleObject(other)['--bbangto-semantic-primary-text']).toBe('#123456');
  });
});

/** 화면 위 글자 미달 목록을 고칠 사람이 바로 읽는 한 줄씩으로. 같은 짝이 여러 버튼에서 걸리면 버튼 이름을 한 줄에 모은다. */
function describePageText(v: ReturnType<typeof auditPageTextContrast>): string[] {
  const where = { base: '화면', elevated: '카드' } as const;
  const lines = new Map<string, string[]>();
  for (const x of v) {
    const key = `${x.name}/${x.presetKey}: ${x.color} ${x.state} ${where[x.surface]} 글자 ${x.fg} / 바탕 ${x.bg} — ${x.measured ?? '측정 불가'}:1`;
    lines.set(key, [...(lines.get(key) ?? []), x.variant]);
  }
  return [...lines].map(([key, variants]) => `${variants.join('·')} ${key}`);
}

describe('auditPageTextContrast — 미달 감지 (fixture)', () => {
  it('(a) 흰 화면 위 흰 글자 → 네 버튼 · 두 바탕에서 below-threshold', () => {
    const v = auditPageTextContrast([solidEntry('x', pageSemantic({ primary: { text: '#FFFFFF' } }))]);
    expect(v.filter((x) => x.state === 'rest').map((x) => `${x.variant} ${x.surface}`)).toEqual([
      'outline base', 'outline elevated', 'ghost base', 'ghost elevated', 'link base', 'link elevated', 'neon base', 'neon elevated',
    ]);
    expect(v[0]).toMatchObject({ name: 'x', presetKey: 'default', color: 'primary', reason: 'below-threshold', required: 4.5, measured: 1 });
  });

  it('(b) 모든 짝이 짙으면 위반 없음', () => {
    expect(auditPageTextContrast([solidEntry('x', pageSemantic())])).toEqual([]);
  });

  it('(c) 색을 못 읽으면 조용히 통과하지 않고 unparseable', () => {
    const v = auditPageTextContrast([solidEntry('x', pageSemantic({ error: { subtle: 'var(--danger-soft)' } }))]);
    expect(v.map((x) => `${x.variant} ${x.color} ${x.state} ${x.surface} ${x.reason}`)).toEqual([
      'outline error hover base unparseable', 'outline error hover elevated unparseable',
      'ghost error hover base unparseable', 'ghost error hover elevated unparseable',
    ]);
  });

  it('(d) 색 스킴(foundationPreset)마다 따로 잰다', () => {
    const v = auditPageTextContrast([
      solidEntry('sg', pageSemantic(), [
        { key: 'light', semantic: pageSemantic() },
        { key: 'dark', semantic: pageSemantic({ background: { base: '#111111', elevated: '#1F1F1F' } }) },
      ]),
    ]);
    expect(new Set(v.map((x) => x.presetKey))).toEqual(new Set(['dark']));
  });

  it('(e) contrastIntent 선언과 무관하게 본다(low 도 감사 대상)', () => {
    const e = { ...solidEntry('x', pageSemantic({ warning: { base: '#FDE68A' } })), meta: { accessibility: { contrastIntent: 'low' } } };
    expect(auditPageTextContrast([e as AuditableEntry]).length).toBeGreaterThan(0);
  });
});

describe('auditPageTextContrast — 실 카탈로그 게이트', () => {
  it('모든 style guide 색 스킴에서 outline · ghost · link · neon 다섯 색이 화면 · 카드 바탕과 마우스 올림 바탕 위에서 4.5 이상이다', () => {
    const violations = auditPageTextContrast(styleGuideCatalog);
    expect(violations, describePageText(violations).join('\n')).toEqual([]);
  });

  it('core base foundation 3종(light·dark·high-contrast)도 4.5 이상이다', () => {
    const base: AuditableEntry[] = [
      { name: 'core-light', foundations: lightFoundation },
      { name: 'core-dark', foundations: darkFoundation },
      { name: 'core-high-contrast', foundations: highContrastFoundation },
    ];
    const violations = auditPageTextContrast(base);
    expect(violations, describePageText(violations).join('\n')).toEqual([]);
  });
});

/**
 * KAN-093 검토 1 — core dark 의 상태색 subtle 은 화면 바탕 쪽(화면 바탕에 base 30%)이라, 그 위에서도 4.5 를 넘기는 화면 위
 * 글자가 base 에서 흰색 쪽으로 10% 넘게 옮겨지지 않는다. 고치기 전에는 subtle 이 중간 밝기(error #A84B4B · warning #8A6313)라
 * 글자를 error 74% · warning 62% · success 42% 옮겨 빨강 · 주황 · 초록 느낌이 거의 남지 않았다.
 */
describe('core dark 상태색 — 화면 위 글자가 base 가까이 남는다', () => {
  const sem = darkFoundation.semantic as unknown as Record<string, { base: string; subtle: string; text?: string }>;

  it.each(['error', 'success', 'warning'])('%s 글자는 base 를 흰색 쪽으로 10% 섞은 색(16진수 반올림)보다 밝지 않다', (c) => {
    const b = parseColor(sem[c].base)!;
    const t = parseColor(sem[c].text ?? sem[c].base)!;
    for (const k of ['r', 'g', 'b'] as const) {
      expect(t[k], `${c} ${k}`).toBeLessThanOrEqual(Math.round(b[k] + 0.1 * (255 - b[k])));
    }
  });

  it.each(['error', 'success', 'warning'])('%s subtle 은 화면 바탕 · 카드 바탕과 1.05 이상 떨어진다 — 마우스 올림이 보인다', (c) => {
    const bg = darkFoundation.semantic.background;
    for (const ground of [bg.base, bg.elevated]) {
      expect(contrastRatio(sem[c].subtle, ground)!).toBeGreaterThanOrEqual(1.05);
    }
  });
});

// ── 없는 semantic 변수 (KAN-060 검토 항목 3 → KAN-065 에서 모든 줄로) ───────────

/**
 * style guide 소스가 읽는 `--bbangto-semantic-*` 변수 중 실제로 만들어지지 않는 것을 `파일:줄 변수` 로 모은다.
 * 없는 변수는 어느 색 스킴에서도 대체값(고정 색)으로만 그려져 색 스킴을 바꿔도 따라가지 않는다 — 포커스 테두리
 * 12곳(`--bbangto-semantic-focus`, KAN-060)과 태그 색·카드 배경 5줄(KAN-065)이 그랬다. 처음에는 포커스 테두리
 * (`outline`) 줄만 봤고, KAN-065 에서 모든 줄로 넓혔다.
 */
function undefinedSemanticVars(
  files: readonly { path: string; text: string }[],
  defined: ReadonlySet<string>,
): string[] {
  const out: string[] = [];
  for (const f of files) {
    f.text.split('\n').forEach((line, i) => {
      for (const m of line.matchAll(/var\(\s*(--bbangto-semantic-[a-z0-9-]+)/g)) {
        if (!defined.has(m[1])) out.push(`${f.path}:${i + 1} ${m[1]}`);
      }
    });
  }
  return out;
}

/** 모든 foundation 이 같은 semantic 구조라 변수 이름은 하나만 펼쳐도 같다. Provider 가 내는 그대로 펼친다(`text` 를 채운다, KAN-093). */
const definedVars = new Set(Object.keys(foundationToStyleObject(lightFoundation)));

describe('없는 semantic 변수 — fixture', () => {
  const run = (text: string) => undefinedSemanticVars([{ path: 'x.tsx', text }], definedVars);

  it('없는 변수(--bbangto-semantic-focus)를 읽는 outline 은 잡힌다', () => {
    expect(run('.b:focus-visible {\n  outline: 2px solid var(--bbangto-semantic-focus, #5BE1FF) !important;\n}')).toEqual([
      'x.tsx:2 --bbangto-semantic-focus',
    ]);
  });

  it('포커스 색 토큰(--bbangto-semantic-border-focus)은 통과한다', () => {
    expect(definedVars.has('--bbangto-semantic-border-focus')).toBe(true);
    expect(run('  outline: 3px solid var(--bbangto-semantic-border-focus, #000) !important;')).toEqual([]);
  });

  it('outline 이 아닌 줄(태그 color, 카드 background-color)의 없는 변수도 잡힌다', () => {
    expect(run("  color: 'var(--bbangto-semantic-focus, #5BE1FF)',")).toEqual(['x.tsx:1 --bbangto-semantic-focus']);
    expect(run('  background-color: var(--bbangto-semantic-bg-elevated, #103A86) !important;')).toEqual([
      'x.tsx:1 --bbangto-semantic-bg-elevated',
    ]);
  });

  it('한 줄짜리 규칙과 -focus-ring 도 잡힌다', () => {
    expect(run('.b:focus-visible { outline: 3px solid var(--bbangto-semantic-focus-ring, #123) !important; }')).toEqual([
      'x.tsx:1 --bbangto-semantic-focus-ring',
    ]);
  });
});

describe('없는 semantic 변수 — 실제 style guide 소스', () => {
  it('style guide 소스가 읽는 semantic 변수는 모두 실제로 만들어진다', () => {
    const dir = dirname(fileURLToPath(import.meta.url));
    const files = readdirSync(dir)
      .filter((name) => name.endsWith('.tsx'))
      .map((name) => ({ path: name, text: readFileSync(join(dir, name), 'utf8') }));
    const violations = undefinedSemanticVars(files, definedVars);
    expect(violations, violations.join('\n')).toEqual([]);
  });
});

// ── 모티프 포커스 테두리 대비 (KAN-065) ──────────────────────────────────────────

/** 모티프 감사 fixture — 색 스킴마다 표면 둘·포커스 토큰·확장 변수를 받는다. */
function motifEntry(
  name: string,
  css: string | undefined,
  presets: { key: string; base: string; elevated?: string; focus?: string; ext?: Record<string, string> }[],
): MotifAuditEntry {
  const found = (base: string, elevated: string, focus: string) =>
    ({ semantic: { background: { base, elevated }, border: { focus } } }) as unknown as AuditableEntry['foundations'];
  const ps = presets.map((p) => ({
    key: p.key,
    label: p.key,
    foundations: found(p.base, p.elevated ?? p.base, p.focus ?? '#000000'),
    extendedFoundations: p.ext,
  }));
  return { name, css, foundations: ps[0].foundations, foundationPresets: ps };
}

/** 위반 목록을 고칠 사람이 바로 읽는 한 줄씩으로. */
const describeMotif = (v: ReturnType<typeof auditMotifFocusContrast>) =>
  v
    .map((x) =>
      x.reason === 'no-css'
        ? `${x.name}: 모티프 CSS 를 못 찾음`
        : `${x.name}/${x.presetKey}: ${x.selector} ${x.prop}: ${x.resolved} — ${x.measured ?? '측정 불가'}:1 (${x.against ?? x.reason})`,
    )
    .join('\n');

describe('motifFocusDecls — 포커스 선언 꺼내기', () => {
  it(':focus 가 든 규칙의 outline·outline-color·box-shadow 만 꺼내고 !important 를 뗀다', () => {
    const d = motifFocusDecls(
      '.b { outline: 2px solid red; }\n.b:hover { box-shadow: 0 0 4px #000; }\n' +
        '.b:focus-visible { outline: 2px solid var(--x, #E9C766) !important; outline-offset: 2px; }\n' +
        '.c:focus { outline-color: #123456; box-shadow: 0 0 0 3px rgba(0,0,0,0.4); }',
    );
    expect(d).toEqual([
      { selector: '.b:focus-visible', prop: 'outline', value: '2px solid var(--x, #E9C766)' },
      { selector: '.c:focus', prop: 'outline-color', value: '#123456' },
      { selector: '.c:focus', prop: 'box-shadow', value: '0 0 0 3px rgba(0,0,0,0.4)' },
    ]);
  });

  it('outline: none 은 건너뛰고 같은 규칙의 box-shadow 고리는 잡는다', () => {
    const d = motifFocusDecls('.b:focus-visible { outline: none; box-shadow: 0 0 0 3px #4F46E5; }');
    expect(d.map((x) => x.prop)).toEqual(['box-shadow']);
  });

  it('@media 안에 든 포커스 규칙도 잡고, 주석 속 규칙은 안 잡는다', () => {
    const d = motifFocusDecls(
      '/* .z:focus { outline: 1px solid #fff; } */\n@media (forced-colors: none) {\n  .b:focus-visible { outline: 2px solid #000; }\n}',
    );
    expect(d).toEqual([{ selector: '.b:focus-visible', prop: 'outline', value: '2px solid #000' }]);
  });
});

describe('auditMotifFocusContrast — 미달 감지 (fixture)', () => {
  const css = '.b:focus-visible { outline: 2px solid var(--bbangto-ext-accent, #E9C766) !important; }';

  it('(a) 확장 변수를 색 스킴 값으로 풀어 잰다 — 한 색 스킴만 미달이어도 위반이고 그 키가 적힌다', () => {
    const v = auditMotifFocusContrast([
      motifEntry('x', css, [
        { key: 'light', base: '#FAF2DD', ext: { '--bbangto-ext-accent': '#E9C766' } },
        { key: 'dark', base: '#1C1B17', ext: { '--bbangto-ext-accent': '#E9C766' } },
      ]),
    ]);
    expect(v).toHaveLength(1);
    expect(v[0]).toMatchObject({ name: 'x', presetKey: 'light', prop: 'outline', reason: 'below-threshold', against: 'base' });
    expect(v[0].resolved).toBe('2px solid #E9C766');
  });

  it('(b) 색 스킴에 없는 변수는 대체값으로 잰다', () => {
    const v = auditMotifFocusContrast([motifEntry('x', css, [{ key: 'light', base: '#FFFFFF' }])]);
    expect(v).toHaveLength(1);
    expect(v[0].resolved).toBe('2px solid #E9C766');
    // 대체값이 어두우면 통과한다.
    const dark = '.b:focus-visible { outline: 2px solid var(--bbangto-ext-accent, #1C1B17); }';
    expect(auditMotifFocusContrast([motifEntry('x', dark, [{ key: 'light', base: '#FFFFFF' }])])).toEqual([]);
  });

  it('(c) semantic 변수는 그 색 스킴의 토큰 값으로 푼다', () => {
    const tok = '.b:focus-visible { outline: 2px solid var(--bbangto-semantic-border-focus, #FAFF69); }';
    expect(auditMotifFocusContrast([motifEntry('x', tok, [{ key: 'light', base: '#FFFFFF', focus: '#1D4ED8' }])])).toEqual([]);
  });

  it('(d) box-shadow 반투명 고리는 표면 위에 합성해 잰다', () => {
    const ring = '.b:focus-visible { outline: none; box-shadow: 0 0 0 3px rgba(79,70,229,0.40); }';
    const v = auditMotifFocusContrast([motifEntry('x', ring, [{ key: 'light', base: '#FFFFFF' }])]);
    expect(v).toHaveLength(1);
    expect(v[0]).toMatchObject({ prop: 'box-shadow', reason: 'below-threshold' });
    // 같은 색이 불투명이면 통과한다.
    const solid = '.b:focus-visible { outline: none; box-shadow: 0 0 0 3px #4F46E5; }';
    expect(auditMotifFocusContrast([motifEntry('x', solid, [{ key: 'light', base: '#FFFFFF' }])])).toEqual([]);
  });

  it('(e) elevated 만 미달이어도 위반이고 자리는 elevated', () => {
    const blue = '.b:focus-visible { outline: 2px solid #1D4ED8; }';
    const v = auditMotifFocusContrast([motifEntry('x', blue, [{ key: 'k', base: '#FFFFFF', elevated: '#2563EB' }])]);
    expect(v).toHaveLength(1);
    expect(v[0].against).toBe('elevated');
  });

  it('(f) 색을 못 풀면 조용히 통과하지 않고 unparseable', () => {
    const noFb = '.b:focus-visible { outline: 2px solid var(--bbangto-ext-missing); }';
    const named = '.b:focus-visible { outline: 2px solid currentColor; }';
    for (const c of [noFb, named]) {
      const v = auditMotifFocusContrast([motifEntry('x', c, [{ key: 'k', base: '#FFFFFF' }])]);
      expect(v).toHaveLength(1);
      expect(v[0]).toMatchObject({ reason: 'unparseable', measured: null });
    }
  });

  it('(g) CSS 를 못 찾으면 no-css — 그 style guide 가 검사에서 조용히 빠지지 않는다', () => {
    const v = auditMotifFocusContrast([motifEntry('x', undefined, [{ key: 'k', base: '#FFFFFF' }])]);
    expect(v).toEqual([expect.objectContaining({ name: 'x', reason: 'no-css', presetKey: null })]);
  });

  it('(h) 포커스 규칙이 없는 CSS 는 위반이 없다(core Button 의 포커스 테두리가 그대로 쓰인다)', () => {
    expect(auditMotifFocusContrast([motifEntry('x', '.b { border: 1px solid red; }', [{ key: 'k', base: '#FFFFFF' }])])).toEqual([]);
  });
});

describe('auditMotifFocusContrast — 실 카탈로그 게이트', () => {
  const entries: MotifAuditEntry[] = styleGuideCatalog.map((sg) => ({ ...sg, css: motifCssOf(sg.wrapperComponents) }));

  it('모든 style guide 에서 모티프 CSS 를 찾는다', () => {
    expect(entries.filter((e) => e.css == null).map((e) => e.name)).toEqual([]);
    expect(entries).toHaveLength(styleGuideCatalog.length);
  });

  it('모든 style guide 색 스킴에서 모티프 포커스 테두리가 표면과 3:1 이상이다', () => {
    const violations = auditMotifFocusContrast(entries);
    expect(violations, describeMotif(violations)).toEqual([]);
  });
});
