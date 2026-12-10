import { contrastRatio, relativeLuminance, surfaceColors } from '@centurio1987/bbangto-ui-tokens';
import type {
  BbangtoFoundation,
  ColorScale,
  SemanticColors,
  TypographyScale,
} from '@centurio1987/bbangto-ui-tokens';

/*
 * Style Guide Catalog — foundations 빌더.
 *
 * 모든 preset이 공유하는 boilerplate(motion 파라미터 / spacing / zIndex / 빈 팔레트
 * 스캐폴드)를 한 곳에 모으고, preset별로 실제 달라지는 값(semantic 색 · 타이포 ·
 * radius · shadow)만 인자로 받아 완전한 BbangtoFoundation을 조립한다. 같은 값을
 * 6개 파일에 반복 작성하지 않으므로 drift가 발생하지 않는다.
 */

/** 모든 preset 공통 motion 파라미터 (keyframes 본체는 core motion 레이어 소유). */
const MOTION: BbangtoFoundation['motion'] = {
  duration: { instant: '0ms', fast: '120ms', normal: '200ms', slow: '320ms' },
  easing: {
    default: 'cubic-bezier(0.4, 0, 0.2, 1)',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  distance: { sm: '4px', md: '8px', lg: '16px' },
  preset: {
    spin: 'bbangto-spin 1s linear infinite',
    pulse: 'bbangto-pulse 1.5s ease-in-out infinite',
    wave: 'bbangto-wave 1.2s ease-in-out infinite',
    bars: 'bbangto-bars 1s ease-in-out infinite',
    ring: 'bbangto-ring 1.4s ease-in-out infinite',
    shimmer: 'bbangto-shimmer 1.6s ease-in-out infinite',
    animatedGradient: 'bbangto-animated-gradient 8s ease-in-out infinite',
    gridDrift: 'bbangto-grid-drift 12s linear infinite',
    gradientText: 'bbangto-gradient-text 4s ease-in-out infinite',
    splitReveal: 'bbangto-split-reveal 300ms cubic-bezier(0, 0, 0.2, 1) both',
    marquee: 'bbangto-marquee 12s linear infinite',
    borderBeam: 'bbangto-border-beam 3s linear infinite',
    glow: 'bbangto-glow 2.4s ease-in-out infinite',
    attentionShake: 'bbangto-attention-shake 480ms cubic-bezier(0.4, 0, 0.2, 1) both',
    attentionBounce: 'bbangto-attention-bounce 620ms cubic-bezier(0.4, 0, 0.2, 1) both',
  },
};

/** 공통 spacing 스케일 (px). */
const SPACING: BbangtoFoundation['spacing'] = {
  0: '0px', 1: '1px', 2: '2px', 3: '3px', 4: '4px',
  5: '5px', 6: '6px', 8: '8px', 10: '10px', 12: '12px',
  16: '16px', 20: '20px', 24: '24px', 32: '32px', 40: '40px',
  48: '48px', 64: '64px',
};

/** 공통 zIndex 레이어. */
const ZINDEX: BbangtoFoundation['zIndex'] = {
  dropdown: 1000, sticky: 1100, overlay: 1200,
  modal: 1300, popover: 1400, toast: 1500,
};

/** 기본 중립 ramp(0=가장 어두움 → 100=가장 밝음). preset이 필요 시 덮어쓴다. */
const DEFAULT_NEUTRAL: Partial<ColorScale> = {
  0: '#0A0A0A', 10: '#171717', 20: '#262626', 30: '#404040', 40: '#525252',
  50: '#737373', 60: '#8C8C8C', 70: '#A3A3A3', 80: '#D4D4D4', 90: '#E5E5E5',
  95: '#F5F5F5', 99: '#FAFAFA', 100: '#FFFFFF',
};

/** 기본 타이포 스케일. preset이 부분 덮어쓰기 가능. */
const DEFAULT_TYPE_SCALE: TypographyScale = {
  display: { fontSize: '72px', lineHeight: '1.0', letterSpacing: '-0.02em', fontWeight: 700 },
  h1: { fontSize: '40px', lineHeight: '1.1', letterSpacing: '-0.01em', fontWeight: 700 },
  h2: { fontSize: '30px', lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: 700 },
  h3: { fontSize: '20px', lineHeight: '1.4', letterSpacing: '0', fontWeight: 600 },
  body: { fontSize: '16px', lineHeight: '1.6', letterSpacing: '0', fontWeight: 400 },
  meta: { fontSize: '12px', lineHeight: '1.5', letterSpacing: '0.04em', fontWeight: 500 },
};

/** 표준 의미색 기본값(상태/카테고리). preset이 입력으로 일부만 덮어쓴다. */
const DEFAULT_ERROR = { base: '#D92D20', hover: '#B42318', active: '#912018', subtle: '#FEE4E2', foreground: '#FFFFFF' } as const;

/**
 * success · warning 기본값 두 벌 — solid 버튼 글자는 그 색 스킴의 반전 글자색(`fgInverse`)이고, 바탕과 마우스 올림 바탕은 그 글자와
 * 4.5:1(WCAG 1.4.3 본문 글자 AA) 이상이다. 반전 글자가 밝은 색 스킴(밝은 화면)은 짙은 바탕을, 어두운 색 스킴(어두운 화면)은 밝은
 * 바탕을 받는다. 값은 KANBAN/docs/solid-fill-contrast/compute.mts 가 계산했다 — 그 쪽 색 스킴 모두의 반전 글자와 4.5 이상이
 * 되도록 옛 기본값(#079455 · #067647, #DC6803 · #B54708)을 글자에서 먼 쪽으로 옮겼다. 반전 글자가 검정 · 흰색에서 먼 색 스킴
 * (예: blueprint 의 짙은 파랑)은 이 기본값에 맞추지 않고 그 파일에서 덮어쓴다. (KAN-092)
 */
const STATUS_UNDER_LIGHT_TEXT = {
  success: { base: '#067946', hover: '#056A3E', active: '#05603A' },
  warning: { base: '#AC5102', hover: '#974702', active: '#93370D' },
} as const;
const STATUS_UNDER_DARK_TEXT = {
  success: { base: '#209F66', hover: '#44AE7E', active: '#05603A' },
  warning: { base: '#DD6B08', hover: '#E28330', active: '#93370D' },
} as const;

/**
 * 상태색 subtle 기본값 두 벌 — 화면이 밝은 색 스킴과 어두운 색 스킴. subtle 은 outline · ghost 버튼에 마우스를 올렸을 때
 * 깔리는 바탕이라, 어두운 화면에 밝은 subtle 이 깔리면 그 위의 화면 위 글자가 4.5:1 을 넘을 수 없다. 어두운 화면용은 그
 * 상태색 base 를 짙은 무채색(#1E1E1E)에 30% 섞은 색이다 — 화면 바탕 · 카드 바탕과 대비 1.05 이상 떨어져 마우스 올림이 보인다.
 * 기본값이 바탕에 붙는 색 스킴은 그 파일에서 덮어쓴다. 값은 KANBAN/docs/page-text-contrast/compute.mts 가 계산했다. (KAN-093)
 */
const STATUS_SUBTLE = {
  light: { error: '#FEE4E2', success: '#DCFAE6', warning: '#FEF0C7' },
  dark: { error: '#56231F', success: '#1F4534', warning: '#573517' },
} as const;

/**
 * 상태색 화면 위 글자(`text`) 기본값 — 화면 밝기 · 상태색 벌(반전 글자 밝기)마다. base 를 화면에서 먼 쪽(밝은 화면이면 검정,
 * 어두운 화면이면 흰색)으로 옮겨 화면 바탕 · 카드 바탕 · subtle 위에서 4.5:1 이상이 되는 값을 색 스킴마다 구하고, 그 쪽 색 스킴의
 * 가운데 값을 기본값으로 둔다. 그보다 더 옮겨야 하는 색 스킴은 그 파일에서 덮어쓴다. base 나 subtle 을 파일에서 덮어쓴 색 스킴에는
 * 쓰지 않는다(그 값으로 다시 계산해야 한다). 짝이 없는 칸은 base 를 쓴다 — 밝은 화면 success · warning 은 대부분 base 가 이미
 * 통과해 기본값이 없다. (KAN-093)
 */
const STATUS_TEXT: Record<'light' | 'dark', Record<'underLightText' | 'underDarkText', Partial<Record<StatusKey, string>>>> = {
  light: {
    underLightText: { error: '#C8291D' },
    underDarkText: { error: '#C8291D' },
  },
  dark: {
    underLightText: { error: '#E77D75' },
    underDarkText: { error: '#E77D75', success: '#5EBA91', warning: '#E7944D' },
  },
};
type StatusKey = 'error' | 'success' | 'warning';

/**
 * 어두운 화면인가 — 화면 바탕과 카드 바탕 색(그라디언트면 스톱마다, 반투명 카드는 화면 바탕 위에 합성)의 평균 상대휘도가
 * 0.18 이하면 어둡다. 값 표를 계산한 스크립트와 같은 규칙이다. 색을 못 읽으면 밝은 화면으로 본다. (KAN-093)
 */
const isDarkPage = (bg: string, bgElevated: string): boolean => {
  const s = surfaceColors({ base: bg, elevated: bgElevated });
  const all = [...s.base, ...s.elevated];
  return all.length > 0 && all.reduce((n, c) => n + relativeLuminance(c), 0) / all.length <= 0.18;
};

/** 어두운 글자인가 — 검정보다 흰색과 대비가 크면 어둡다. 못 읽으면 밝은 글자로 본다. */
const isDarkText = (c: string): boolean => (contrastRatio(c, '#FFFFFF') ?? 0) > (contrastRatio(c, '#000000') ?? 0);

/** makeSemantic 입력 — preset이 신경 쓰는 핵심 색만 받는다. */
export interface SemanticInput {
  bg: string; bgElevated: string; bgSunken: string; overlay: string;
  fg: string; fgMuted: string; fgSubtle: string; fgInverse: string;
  border: string; borderMuted: string; borderStrong: string; focus: string;
  primaryBase: string; primaryHover: string; primaryActive: string; primarySubtle: string; primaryFg: string;
  /** primary 의 화면 위 글자(outline · ghost · link · neon). primaryBase 가 화면 위 글자로 4.5:1 에 못 미칠 때만 둔다. (KAN-093) */
  primaryText?: string;
  /** 카테고리/태그 강조 색(없으면 primaryBase로 폴백). */
  accent?: string; accent2?: string; accent3?: string;
  /** 상태색 부분 덮어쓰기(다크 테마 등). */
  error?: Partial<SemanticColors['error']>;
  success?: Partial<SemanticColors['success']>;
  warning?: Partial<SemanticColors['warning']>;
  disabled?: Partial<SemanticColors['disabled']>;
  category?: Partial<SemanticColors['category']>;
}

/** 핵심 색만 받아 SemanticColors 전체(상태/카테고리 기본값 포함)를 채운다. */
export function makeSemantic(i: SemanticInput): SemanticColors {
  const a1 = i.accent ?? i.primaryBase;
  const a2 = i.accent2 ?? a1;
  const a3 = i.accent3 ?? i.primaryBase;
  const set = isDarkText(i.fgInverse) ? 'underDarkText' : 'underLightText';
  const status = set === 'underDarkText' ? STATUS_UNDER_DARK_TEXT : STATUS_UNDER_LIGHT_TEXT;
  const page = isDarkPage(i.bg, i.bgElevated) ? 'dark' : 'light';
  /** 상태색 하나 — 기본값 위에 화면 밝기의 subtle 과 text 기본값, 그 위에 파일의 덮어쓰기. */
  const statusOf = <T extends object>(k: StatusKey, def: T, over?: Partial<SemanticColors[StatusKey]>) => {
    const own = over?.base !== undefined || over?.subtle !== undefined;
    const text = own ? undefined : STATUS_TEXT[page][set][k];
    return { ...def, subtle: STATUS_SUBTLE[page][k], ...(text ? { text } : {}), ...over };
  };
  return {
    background: { base: i.bg, elevated: i.bgElevated, sunken: i.bgSunken, overlay: i.overlay },
    foreground: { base: i.fg, muted: i.fgMuted, subtle: i.fgSubtle, inverse: i.fgInverse },
    border: { base: i.border, muted: i.borderMuted, strong: i.borderStrong, focus: i.focus },
    primary: {
      base: i.primaryBase, hover: i.primaryHover, active: i.primaryActive,
      subtle: i.primarySubtle, foreground: i.primaryFg,
      ...(i.primaryText ? { text: i.primaryText } : {}),
    },
    error: statusOf('error', DEFAULT_ERROR, i.error),
    success: statusOf('success', { ...status.success, foreground: i.fgInverse }, i.success),
    warning: statusOf('warning', { ...status.warning, foreground: i.fgInverse }, i.warning),
    disabled: {
      background: i.bgSunken, foreground: i.fgSubtle, border: i.borderMuted,
      ...i.disabled,
    },
    category: {
      planning: a2, architecture: i.primaryBase, strategy: a3, tech: a1,
      design: a1, research: a2, quality: a3, leadership: a1,
      ...i.category,
    },
  };
}

/** makeFoundations 입력. */
export interface FoundationInput {
  name: string;
  description: string;
  semantic: SemanticColors;
  fontSans: string;
  fontMono: string;
  radius: BbangtoFoundation['radius'];
  shadow: BbangtoFoundation['shadow'];
  /** 부분 덮어쓰기. 미지정 항목은 DEFAULT_TYPE_SCALE 사용. */
  typeScale?: Partial<TypographyScale>;
  /** 미지정 시 DEFAULT_NEUTRAL. */
  neutral?: Partial<ColorScale>;
}

/**
 * base foundation의 비색상 토큰(typography·radius·shadow·spacing·motion·zIndex)을 그대로 유지하고
 * 색(semantic·neutral)만 교체해 색 스킴 변형(tweak)을 만든다. 비색상 토큰을 base에서 복사하므로
 * "색 스킴만" 제약이 구조적으로 강제된다.
 */
export function makeColorway(
  base: BbangtoFoundation,
  over: { name: string; description?: string; semantic: SemanticColors; neutral?: Partial<ColorScale> },
): BbangtoFoundation {
  return {
    ...base,
    name: over.name,
    description: over.description ?? base.description,
    semantic: over.semantic,
    // neutral은 base와 병합(필수 단계 누락 방지).
    palette: { ...base.palette, neutral: { ...base.palette.neutral, ...over.neutral } },
  };
}

/** 공통 boilerplate + preset 고유값을 합쳐 완전한 BbangtoFoundation을 만든다. */
export function makeFoundations(input: FoundationInput): BbangtoFoundation {
  return {
    name: input.name,
    description: input.description,
    palette: {
      common: { white: '#ffffff', black: '#000000' },
      neutral: input.neutral ?? DEFAULT_NEUTRAL,
      coolNeutral: {},
      blue: {},
      red: {},
      green: {},
      orange: {},
    },
    semantic: input.semantic,
    typography: {
      fontFamily: { sans: input.fontSans, mono: input.fontMono },
      scale: { ...DEFAULT_TYPE_SCALE, ...input.typeScale },
    },
    spacing: SPACING,
    radius: input.radius,
    shadow: input.shadow,
    motion: MOTION,
    zIndex: ZINDEX,
  };
}
