import type { StyleGuide, VisualMotif } from '@centurio1987/bbangto-ui-core';
import { makeFoundations, makeSemantic, makeColorway } from './_foundation';
import { makeMotifWrappers } from './_motif';
import { makeShowcase, type ShowcaseCopy } from './_showcase';
import { bauhausGeometricCopyExt } from './_showcaseCopy/bauhausGeometric';

/*
 * Bauhaus_Geometric_01 — 바우하우스 기하 구성.
 *
 * 3원색(빨/노/파) + 흑백, 기하 산세리프, radius none을 기본으로 하되
 * 의도적인 원형 요소로 대비를 준다. 면 분할과 기하 블록으로 구성한다.
 * 원색 대비가 강하므로 텍스트·포커스 대비를 별도로 확보한다.
 */

const RED = '#E63946';
const YELLOW = '#FFCA3A';
const BLUE = '#1D3557';
const INK = '#1A1A1A';
const PAPER = '#F4F1EA';

const foundations = makeFoundations({
  name: 'bauhaus-geometric-01',
  description: '바우하우스 기하 구성 — 3원색(빨·노·파) + 흑백, 기하 산세리프, 면 분할·원형 장식',
  fontSans: "'Futura', 'Century Gothic', system-ui, sans-serif",
  fontMono: "'Futura', 'Century Gothic', ui-monospace, monospace",
  radius: { none: '0px', sm: '0px', md: '0px', lg: '0px', xl: '0px', full: '9999px' },
  shadow: {
    none: 'none',
    sm: '2px 2px 0 #1A1A1A',
    md: '4px 4px 0 #1A1A1A',
    lg: '6px 6px 0 #1A1A1A',
    xl: '8px 8px 0 #1A1A1A',
  },
  semantic: makeSemantic({
    bg: PAPER,
    bgElevated: '#FFFFFF',
    bgSunken: '#E7E2D6',
    overlay: 'rgba(26,26,26,0.55)',
    fg: INK,
    fgMuted: '#3D3D3D',
    fgSubtle: '#6B6B6B',
    fgInverse: '#FFFFFF',
    border: INK,
    borderMuted: 'rgba(26,26,26,0.30)',
    borderStrong: '#000000',
    focus: BLUE,
    primaryBase: BLUE,
    primaryHover: '#16283F',
    primaryActive: '#101D2E',
    primarySubtle: 'rgba(29,53,87,0.14)',
    primaryFg: '#FFFFFF',
    accent: RED,
    accent2: YELLOW,
    accent3: BLUE,
  }),
});

const extendedFoundations: Record<string, string> = {
  '--bbangto-ext-shape-circle': RED,
  '--bbangto-ext-shape-triangle': YELLOW,
  '--bbangto-ext-shape-square': BLUE,
  '--bbangto-ext-grid-line': INK,
  '--bbangto-ext-block-divide': '4px',
};

/* 색 스킴 변형(color scheme) — 면 분할·원형 장식·굵은 윤곽선 모티프는 base에서 상속. */

/* 다크: 검은 캔버스 위 종이색 텍스트, 노랑을 키컬러로 전환한 바우하우스 야간 구성. */
const darkFoundations = makeColorway(foundations, {
  name: 'bauhaus-geometric-01-dark',
  description: '바우하우스 다크 — 흑색 캔버스 + 종이색 텍스트, 노랑 키컬러',
  semantic: makeSemantic({
    bg: '#1A1A1A', bgElevated: '#262626', bgSunken: '#0F0F0F', overlay: 'rgba(0,0,0,0.60)',
    fg: '#F4F1EA', fgMuted: '#C9C4B8', fgSubtle: '#8F8B80', fgInverse: '#1A1A1A',
    border: '#F4F1EA', borderMuted: 'rgba(244,241,234,0.30)', borderStrong: '#FFFFFF', focus: '#FFCA3A',
    primaryBase: '#FFCA3A', primaryHover: '#E6B22F', primaryActive: '#CC9E29',
    primarySubtle: 'rgba(255,202,58,0.18)', primaryFg: '#1A1A1A',
    accent: RED, accent2: YELLOW, accent3: BLUE,
  }),
});
const darkExt: Record<string, string> = {
  '--bbangto-ext-shape-circle': RED,
  '--bbangto-ext-shape-triangle': YELLOW,
  '--bbangto-ext-shape-square': '#5B84B1',
  '--bbangto-ext-grid-line': '#F4F1EA',
  '--bbangto-ext-block-divide': '4px',
};

/* 레드 액센트: 종이 캔버스는 유지하되 키컬러를 파랑→빨강으로 전환한 강조 변형. */
const redFoundations = makeColorway(foundations, {
  name: 'bauhaus-geometric-01-red',
  description: '바우하우스 레드 — 종이 캔버스 + 빨강 키컬러 강조',
  semantic: makeSemantic({
    bg: PAPER, bgElevated: '#FFFFFF', bgSunken: '#E7E2D6', overlay: 'rgba(26,26,26,0.55)',
    fg: INK, fgMuted: '#3D3D3D', fgSubtle: '#6B6B6B', fgInverse: '#FFFFFF',
    border: INK, borderMuted: 'rgba(26,26,26,0.30)', borderStrong: '#000000', focus: RED,
    primaryBase: RED, primaryHover: '#EA5964', primaryActive: '#A81F2C',
    primarySubtle: 'rgba(230,57,70,0.14)', primaryFg: '#000000', primaryText: '#B32C37',
    accent: BLUE, accent2: YELLOW, accent3: RED,
  }),
});
const redExt: Record<string, string> = {
  '--bbangto-ext-shape-circle': BLUE,
  '--bbangto-ext-shape-triangle': YELLOW,
  '--bbangto-ext-shape-square': RED,
  '--bbangto-ext-grid-line': INK,
  '--bbangto-ext-block-divide': '4px',
};

const STYLE_ID = 'bbangto-bauhaus-geometric-01-motif';
const CSS = `
.bbangto-bau-btn {
  position: relative;
  background: var(--bbangto-ext-shape-square, #1D3557) !important;
  color: #fff !important;
  border: 3px solid var(--bbangto-ext-grid-line, #1A1A1A) !important;
  border-radius: 0 !important;
  font-family: 'Futura', 'Century Gothic', system-ui, sans-serif !important;
  font-weight: 700 !important;
  letter-spacing: 0.06em !important;
  text-transform: uppercase !important;
  box-shadow: var(--bbangto-shadow-sm, 2px 2px 0 #1A1A1A) !important;
  transition: transform 140ms ease, box-shadow 140ms ease !important;
}
.bbangto-bau-btn::after {
  content: '';
  position: absolute;
  top: -3px;
  right: -3px;
  width: 10px;
  height: 10px;
  background: var(--bbangto-ext-shape-circle, #E63946);
  border: 3px solid var(--bbangto-ext-grid-line, #1A1A1A);
  border-radius: 9999px;
  pointer-events: none;
}
.bbangto-bau-btn:hover { transform: translate(-2px,-2px); box-shadow: var(--bbangto-shadow-md, 4px 4px 0 #1A1A1A) !important; }
.bbangto-bau-btn:active { transform: translate(0,0); box-shadow: var(--bbangto-shadow-sm, 2px 2px 0 #1A1A1A) !important; }
.bbangto-bau-btn:focus-visible { outline: 3px solid var(--bbangto-ext-shape-circle, #E63946) !important; outline-offset: 3px; }
.bbangto-bau-card {
  position: relative;
  background: var(--bbangto-semantic-background-elevated, #fff) !important;
  border: 3px solid var(--bbangto-ext-grid-line, #1A1A1A) !important;
  border-radius: 0 !important;
  box-shadow: var(--bbangto-shadow-md, 4px 4px 0 #1A1A1A) !important;
  overflow: hidden;
}
.bbangto-bau-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: var(--bbangto-ext-block-divide, 4px);
  background: linear-gradient(90deg,
    var(--bbangto-ext-shape-circle, #E63946) 0 33.33%,
    var(--bbangto-ext-shape-triangle, #FFCA3A) 33.33% 66.66%,
    var(--bbangto-ext-shape-square, #1D3557) 66.66% 100%);
  pointer-events: none;
}
@media (prefers-reduced-motion: reduce) {
  .bbangto-bau-btn { transition: none !important; }
  .bbangto-bau-btn:hover, .bbangto-bau-btn:active { transform: none; }
}
`;

const wrapperComponents = makeMotifWrappers({
  styleId: STYLE_ID,
  css: CSS,
  buttonClass: 'bbangto-bau-btn',
  cardClass: 'bbangto-bau-card',
  displayPrefix: 'Bauhaus',
  tag: {
    defaultTone: 'accent',
    baseStyle: {
      display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 11px',
      borderRadius: 0, fontFamily: "'Futura', 'Century Gothic', system-ui, sans-serif",
      fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', lineHeight: 1.6,
      textTransform: 'uppercase', whiteSpace: 'nowrap', border: '2px solid #1A1A1A',
    },
    // 색 결합 해소 — semantic CSS 변수 + 기존 hex fallback으로 색 스킴을 따라간다.
    tones: {
      accent: {
        background: 'var(--bbangto-semantic-primary-subtle, #E63946)',
        color: 'var(--bbangto-semantic-primary-active, #FFFFFF)',
      },
      muted: {
        background: 'var(--bbangto-semantic-background-sunken, #F4F1EA)',
        color: 'var(--bbangto-semantic-foreground-muted, #1A1A1A)',
      },
      solid: {
        background: 'var(--bbangto-semantic-primary-base, #1D3557)',
        color: 'var(--bbangto-semantic-primary-foreground, #FFFFFF)',
      },
    },
  },
});

const copy: ShowcaseCopy = {
  badge: 'BAUHAUS GRID',
  title: '기하로 조립한 화면',
  tagline: '원·삼각·사각이 만드는 질서',
  body: '빨·노·파 3원색과 흑백, 면 분할과 굵은 윤곽선으로 구성을 만든다. 직각 면 위에 의도된 원형 장식을 얹어 긴장감을 준다.',
  ctaPrimary: '시작하기',
  ctaSecondary: '구성 보기',
  bandTitle: '기하 구성으로 짜인 인터페이스, 지금 살펴보세요.',
  items: [
    { name: 'Circle', tone: 'accent', tag: 'SHAPE', desc: '직각 면 위에 얹은 원형으로 초점을 만든다.' },
    { name: 'Grid', tone: 'muted', tag: 'LAYOUT', desc: '면 분할과 굵은 윤곽선으로 격자 질서를 세운다.' },
    { name: 'Primary', tone: 'solid', tag: 'COLOR', desc: '빨·노·파 원색 블록으로 위계를 나눈다.' },
  ],
};

const Showcase = makeShowcase(wrapperComponents, copy, 'BauhausShowcase', bauhausGeometricCopyExt);

const guidelines: Record<string, Record<string, unknown>> = {
  surface: {
    title: '표면 & 구성',
    dos: ['직각 면 + 굵은 윤곽선으로 기하 블록을 만든다.', '원·삼각·사각 장식은 면 위에 의도적으로 배치한다.'],
    donts: ['둥근 모서리를 남발하지 않는다(원형은 의도된 장식만).', '도형 장식이 본문 가독성을 가리지 않게 한다.'],
  },
  accessibility: {
    title: '접근성',
    rules: [
      '원색 대비가 강하므로 텍스트는 흑/백으로 충분한 대비를 확보한다.',
      'focus-visible에 3px 원색 outline + offset을 둔다.',
      'prefers-reduced-motion에서 hover transform을 끈다.',
    ],
  },
  typography: {
    title: '타이포그래피',
    rule: '기하 산세리프(Futura/Century Gothic). 라벨·수치는 대문자 + 넓은 자간.',
    requiredFonts: ['Futura', 'Century Gothic'],
  },
};

const visualMotif: VisualMotif = {
  summary: 'Bauhaus_Geometric_01: 종이 캔버스 위 3원색(빨·노·파)+흑백, 기하 산세리프, 직각 면 분할과 굵은 윤곽선, 의도된 원형 장식.',
  components: {
    Button: {
      description: '직각 원색 블록 버튼. 굵은 윤곽선과 하드 그림자, 모서리에 얹힌 원형 장식이 시그니처다.',
      specs: ['배경: 파랑 면 블록', '보더: 3px 흑색 윤곽선', '모서리: radius none(0)', '장식: 우상단 원형 도트', 'focus-visible: 3px 빨강 outline'],
    },
    Card: {
      description: '카드 상단에 빨·노·파 3분할 띠를 두른 종이 면. 직각 윤곽선과 하드 그림자로 구성한다.',
      specs: ['배경: 흰 종이 면', '보더: 3px 흑색 윤곽선', '상단: 3원색 분할 띠', '그림자: 하드(4px 오프셋 흑색)'],
    },
    Tag: {
      description: '직각 라벨 배지. tone별 원색 블록 + 흑색 보더로 분류를 표시한다.',
      specs: ['배경: tone별 원색(accent 빨강 / muted 종이 / solid 파랑)', '모서리: 직각(0)', '폰트: 기하 산세리프 대문자', '보더: 2px 흑색'],
    },
  },
  example: Showcase,
};

export const BauhausShowcase = Showcase;
export const bauhausGeometricWrappers = wrapperComponents;

export const bauhausGeometricStyleGuide: StyleGuide = {
  name: 'bauhaus-geometric-01',
  description: foundations.description,
  foundations,
  extendedFoundations,
  foundationPresets: [
    { key: 'default', label: '기본 (Blue / Paper)', foundations, extendedFoundations },
    { key: 'dark', label: '다크 (Yellow / Ink)', foundations: darkFoundations, extendedFoundations: darkExt },
    { key: 'red', label: '레드 액센트 (Red / Paper)', foundations: redFoundations, extendedFoundations: redExt },
  ],
  defaultFoundationKey: 'default',
  wrapperComponents,
  patterns: { BauhausShowcase: Showcase },
  guidelines,
  visualMotif,
  meta: {
    displayName: 'Bauhaus_Geometric_01',
    trendIndex: 9,
    family: 'typographic-editorial',
    priority: 'P2',
    summary: '3원색(빨·노·파)+흑백, 기하 산세리프, 직각 면 분할과 굵은 윤곽선·하드 그림자, 의도된 원형 장식의 기하 구성.',
    tags: ['geometric', 'sharp', 'vivid', 'high-contrast', 'grid', 'typographic', 'retro'],
    mood: { formality: 3, energy: 4, warmth: 3, density: 3, ornament: 3 },
    characteristics: {
      cornerRadius: 'sharp',
      borderWeight: 'bold',
      shadow: 'hard',
      density: 'balanced',
      motion: 'subtle',
      colorScheme: 'both',
      contrast: 'high',
    },
    domains: ['marketing', 'landing', 'creative-agency', 'portfolio', 'editorial'],
    useWhen: [
      '포스터풍 기하 구성으로 강한 브랜드 인상을 줄 때 쓴다.',
      '3원색과 굵은 윤곽선으로 임팩트가 필요한 랜딩·Hero에 쓴다.',
      '디자인 에이전시·포트폴리오처럼 조형 개성을 드러낼 때 쓴다.',
      '면 분할과 기하 블록으로 명확한 위계를 세울 때 쓴다.',
    ],
    avoidWhen: [
      '데이터 밀도 높은 대시보드·긴 폼처럼 차분한 가독성이 우선일 때 피한다.',
      '부드럽고 따뜻한 소비자 감성(키즈·파스텔)이 필요할 때 피한다.',
      '절제된 미니멀 기업 톤이 요구될 때 피한다.',
    ],
    accessibility: {
      contrastIntent: 'aa',
      colorblindConsidered: false,
      motionHeavy: false,
      darkFirst: false,
    },
    related: ['swiss-international-01', 'memphis-postmodern-01'],
  },
};
