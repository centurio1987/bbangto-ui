/**
 * KAN-092 검토 근거 — 모티프 CSS 가 덮는 solid 버튼의 글자 대비를 어림한다. 재기만 하고 아무것도 고치지 않는다.
 *
 *   cd packages/style-guide-catalog && node_modules/.bin/tsx --conditions=bbangto-source ../../KANBAN/docs/solid-fill-contrast/motif-probe.mts
 *
 * 스타일 가이드의 모티프 래퍼는 그 가이드의 모든 Button(색 · 변형 모두)에 버튼 클래스를 붙이고, 모티프 CSS 가 그 클래스에
 * `color` · `background` 를 `!important` 로 걸면 토큰 색을 덮는다. 여기서는 클래스 하나짜리 규칙(`.x-btn {…}`)과
 * `.x-btn:hover {…}` 의 `color` · `background` 만 읽는다 — 다른 선택자 · 의사 요소 · 그림자 · 테두리는 안 본다.
 * 모티프가 안 칠한 쪽은 solid 토큰(SOLID_FILL_TOKENS)이 칠한다고 본다. `transparent` 바탕은 화면 바탕(background.base)으로 재고,
 * 반투명 바탕은 화면 바탕 위에 겹쳐 잰다(화면 바탕도 반투명이면 흰색 위에 먼저 겹친다).
 * 그래서 어림값이다. 브라우저가 그린 색으로 재려면 Storybook 에서 래퍼를 씌워 재야 한다(확인 안 함).
 */
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../../..');
const tokens = await import(join(ROOT, 'packages/tokens/src/index.ts'));
const sgc = await import(join(ROOT, 'packages/style-guide-catalog/src/index.ts'));
const motif = await import(join(ROOT, 'packages/style-guide-catalog/src/_motif.tsx'));
const { contrastRatio, extractColors, compositeOver, parseColor, flattenToCSSVars, SOLID_FILL_TOKENS, SOLID_FILL_COLORS, SOLID_FILL_CONTRAST_MIN: MIN } = tokens;

function resolveVars(value: string, vars: Record<string, string>): string {
  let v = value;
  for (let i = 0; i < 8 && v.includes('var('); i++) {
    v = v.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*((?:[^()]|\([^()]*\))*))?\)/g, (_m, n: string, fb?: string) => vars[n] ?? (fb ?? '').trim());
  }
  return v;
}

function decls(css: string, selector: string): Record<string, string> {
  const out: Record<string, string> = {};
  const text = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of text.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const sels = m[1].split(',').map((s) => s.trim().replace(/\s+/g, ' '));
    if (!sels.includes(selector)) continue;
    for (const raw of m[2].split(';')) {
      const i = raw.indexOf(':');
      if (i < 0) continue;
      const prop = raw.slice(0, i).trim().toLowerCase();
      if (prop === 'color' || prop === 'background' || prop === 'background-color') {
        out[prop === 'background-color' ? 'background' : prop] = raw.slice(i + 1).replace(/!important/i, '').trim();
      }
    }
  }
  return out;
}

const WHITE = parseColor('#FFFFFF');
const worst = (fg: string, bg: string, page: string): number | null => {
  const fgs = extractColors(fg);
  const pages = extractColors(page).map((c: { a: number }) => (c.a < 1 ? compositeOver(c, WHITE) : c));
  const bgs = extractColors(bg).flatMap((c: { a: number }) => (c.a < 1 ? pages.map((p: unknown) => compositeOver(c, p)) : [c]));
  if (fgs.length !== 1 || !bgs.length) return null;
  let w: number | null = null;
  for (const b of bgs) {
    const r = contrastRatio(fgs[0], b);
    if (r == null) return null;
    if (w == null || r < w) w = r;
  }
  return w;
};

const rows: string[] = [];
let guides = 0, guidesHit = 0, schemes = 0, schemesHit = 0, cells = 0, cellsBad = 0, cellsUnread = 0;
for (const sg of sgc.styleGuideCatalog) {
  const css: string | undefined = motif.motifCssOf(sg.wrapperComponents);
  if (!css) continue;
  const cls = css.match(/\.(bbangto-[\w-]*btn)\b/)?.[1];
  if (!cls) continue;
  const rest = decls(css, `.${cls}`);
  const hover = { ...rest, ...decls(css, `.${cls}:hover`) };
  if (!rest.color && !rest.background && !hover.color && !hover.background) continue;
  guides++;
  let hit = false;
  const presets = sg.foundationPresets?.length ? sg.foundationPresets : [{ key: 'default', foundations: sg.foundations, extendedFoundations: sg.extendedFoundations }];
  for (const p of presets) {
    schemes++;
    const vars = { ...flattenToCSSVars(p.foundations), ...(p.extendedFoundations ?? {}) };
    const sem = p.foundations.semantic;
    const page = sem.background.base;
    const bad: string[] = [];
    for (const color of SOLID_FILL_COLORS) {
      const t = SOLID_FILL_TOKENS[color];
      for (const [state, d, bgTok] of [['쉴 때', rest, t.bg], ['올림', hover, t.hoverBg]] as const) {
        cells++;
        let bg = d.background ? resolveVars(d.background, vars) : sem[bgTok[0]][bgTok[1]];
        if (/^transparent$/i.test(bg.trim()) || /^none$/i.test(bg.trim())) bg = page;
        const fg = d.color ? resolveVars(d.color, vars) : sem[t.fg[0]][t.fg[1]];
        const r = worst(fg, bg, page);
        if (r == null) { cellsUnread++; continue; }
        if (r + 1e-9 < MIN) { cellsBad++; bad.push(`${color} ${state} ${r.toFixed(2)}`); }
      }
    }
    if (bad.length) { schemesHit++; hit = true; rows.push(`${sg.name}/${p.key}: ${bad.join(', ')}`); }
  }
  if (hit) guidesHit++;
}
console.log(rows.join('\n'));
console.log(`— 모티프가 버튼 글자나 바탕을 칠하는 스타일 가이드 ${guides}개(색 스킴 ${schemes}개) 가운데 4.5 아래 칸이 있는 것 ${guidesHit}개(색 스킴 ${schemesHit}개). 칸 ${cells}개 중 4.5 아래 ${cellsBad}개, 못 읽음 ${cellsUnread}개.`);
