/**
 * KAN-092 검토서 그림 — 판단 항목마다 한두 장. values.json 과 지금 소스에서 색을 읽어 칩으로 칠한다.
 *
 *   cd packages/style-guide-catalog && node_modules/.bin/tsx --conditions=bbangto-source \
 *     ../../KANBAN/docs/solid-fill-contrast/review-figs.mts <출력 폴더>
 *
 * 칩 하나가 버튼 하나다. 숫자는 글자 대비이고, 빨간 테두리는 4.5 아래다. 칩 뒤 바탕은 그 색 스킴의 화면 바탕(background.base)이다.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '../../..');
const OUT = process.argv[2];
if (!OUT) throw new Error('출력 폴더를 주세요');
mkdirSync(OUT, { recursive: true });
const tokens = await import(join(ROOT, 'packages/tokens/src/index.ts'));
const sgc = await import(join(ROOT, 'packages/style-guide-catalog/src/index.ts'));
const motif = await import(join(ROOT, 'packages/style-guide-catalog/src/_motif.tsx'));
const { chromium } = await import(join(ROOT, 'apps/storybook/node_modules/playwright/index.mjs'));
const { contrastRatio, extractColors, compositeOver, parseColor, flattenToCSSVars, SOLID_FILL_CONTRAST_MIN: MIN } = tokens;

const values = JSON.parse(readFileSync(join(HERE, 'values.json'), 'utf8'));
type Row = { color: string; before: Record<string, string>; after: Record<string, string> };
const rowOf = (id: string, color: string): Row => values.results.find((r: { id: string }) => r.id === id).rows.find((x: Row) => x.color === color);
const presetOf = (id: string) => {
  const [name, key] = id.slice(3).split('/');
  const sg = sgc.styleGuideCatalog.find((s: { name: string }) => s.name === name);
  const p = sg.foundationPresets?.find((x: { key: string }) => x.key === key) ?? { key: 'default', foundations: sg.foundations, extendedFoundations: sg.extendedFoundations };
  return { sg, p };
};
const fnd = await import(join(ROOT, 'packages/foundations/src/index.ts'));
const pageOf = (id: string): string =>
  id.startsWith('foundations:') ? fnd.foundationCatalog[id.slice(12)].semantic.background.base : presetOf(id).p.foundations.semantic.background.base;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const WHITE = parseColor('#FFFFFF');
/** 반투명 바탕은 화면 바탕 위에 겹쳐 잰다(화면 바탕도 반투명이면 흰색 위에 먼저). 그라디언트는 가장 낮은 스톱. */
function ratio(fg: string, bg: string, page: string): number {
  const pages = extractColors(page).map((c: { a: number }) => (c.a < 1 ? compositeOver(c, WHITE) : c));
  const bgs = extractColors(bg).flatMap((c: { a: number }) => (c.a < 1 ? pages.map((p: unknown) => compositeOver(c, p)) : [c]));
  return Math.min(...bgs.map((b: unknown) => contrastRatio(extractColors(fg)[0], b) ?? 0));
}
const chip = (bg: string, fg: string, label: string, page: string, border?: string) => {
  const r = ratio(fg, bg, page);
  const bad = r + 1e-9 < MIN;
  const b = border ? `border:2px solid ${esc(border)};` : '';
  return `<span class="chip" style="background:${esc(bg)};color:${esc(fg)};${b}">${esc(label)}<b class="${bad ? 'bad' : ''}">${r.toFixed(2)}</b></span>`;
};
const solidPair = (bg: string, hover: string, fg: string, page: string) =>
  `<span class="pair">${chip(bg, fg, '쉴 때', page)}${chip(hover, fg, '올림', page)}</span>`;
const pageBox = (page: string, inner: string) => `<div class="page" style="background:${esc(page)}">${inner}</div>`;

const CSS = `body{margin:0;padding:20px 24px;width:912px;font:13px/1.45 system-ui,sans-serif;background:#fff;color:#111}
h1{font-size:16px;margin:0 0 4px}p.sub{margin:0 0 12px;color:#444;font-size:12px}
table{border-collapse:collapse;width:100%}th,td{padding:6px 8px;border-top:1px solid #ddd;vertical-align:middle;text-align:left}
th{font-weight:600;font-size:12px;color:#444}td.id{font-size:12px;font-weight:600}td.id i{display:block;font-style:normal;font-weight:400;color:#666;font-size:11px}
.pair{display:inline-flex;gap:4px}.chip{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:6px;font-weight:600;white-space:nowrap;font-size:12px;box-sizing:border-box}
.chip b{font-weight:500;font-size:11px;opacity:.85}.chip b.bad{outline:2px solid #e00;border-radius:3px;padding:0 2px;opacity:1}
.page{padding:6px;border-radius:8px;display:inline-flex;gap:6px;align-items:center}.k{font-size:11px;color:#666;margin-right:4px}`;
const doc = (title: string, sub: string, body: string) =>
  `<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><style>${CSS}</style><h1>${esc(title)}</h1><p class="sub">${esc(sub)}</p>${body}</html>`;

const figs: Record<string, string> = {};

/* compute.mts 의 mix · moveAway 와 같은 계산 — 규칙 없이 옮겼다면 어디서 멈추는지 보이려고 쓴다. */
const toHex = (c: { r: number; g: number; b: number }) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
const cr = (a: string, b: string): number => contrastRatio(a, b) ?? 0;
const isDark = (c: string) => cr(c, '#FFFFFF') > cr(c, '#000000');
const mix = (c: string, target: string, t: number) => {
  const a = parseColor(c)!, b = parseColor(target)!;
  return toHex({ r: a.r * (1 - t) + b.r * t, g: a.g * (1 - t) + b.g * t, b: a.b * (1 - t) + b.b * t });
};
const moveAway = (bg: string, text: string): string => {
  if (cr(text, bg) + 1e-9 >= MIN) return bg;
  for (let k = 1; k <= 50; k++) { const v = mix(bg, isDark(text) ? '#FFFFFF' : '#000000', k / 50); if (cr(text, v) + 1e-9 >= MIN) return v; }
  return bg;
};

/* 1 — 상태색 기본값 두 벌 */
{
  const ids: [string, string][] = [
    ['sg:minimal-saas-01/default', '반전 글자가 밝은 색 스킴 — 짙은 쪽 기본값'],
    ['sg:minimal-saas-01/dark', '반전 글자가 어두운 색 스킴 — 밝은 쪽 기본값'],
    ['sg:glassmorphism-aurora-01/default', '글자만 바꿔도 되던 칸(111칸 가운데 둘) — 기본값을 같이 써서 바탕도 옮김'],
    ['sg:blueprint-technical-01/default', '반전 글자가 짙은 파랑 — 기본값 대신 파일에서 덮어씀'],
  ];
  let t = '<table><tr><th>색 스킴</th><th>success · 앞 / 뒤</th><th>warning · 앞 / 뒤</th></tr>';
  for (const [id, note] of ids) {
    const page = pageOf(id);
    const td = (c: string) => {
      const r = rowOf(id, c);
      return `<td>${pageBox(page, `<span class="k">앞</span>${solidPair(r.before.base, r.before.hover, r.before.foreground, page)}`)}<div style="height:4px"></div>${pageBox(page, `<span class="k">뒤</span>${solidPair(r.after.base, r.after.hover, r.after.foreground, page)}`)}</td>`;
    };
    t += `<tr><td class="id">${esc(id.slice(3))}<i>${esc(note)}</i></td>${td('success')}${td('warning')}</tr>`;
  }
  figs['1-status-defaults'] = doc('상태색 기본값 두 벌 — 스타일 가이드 success · warning', '앞은 고치기 전, 뒤는 지금입니다. 글자는 그 색 스킴의 반전 글자색이고, 바탕은 그 글자에서 먼 쪽으로 옮겼습니다.', t + '</table>');
}

/* 2 — 마우스 올림 바탕 떨어뜨리기. 「떨어뜨리지 않는다」는 이 색 스킴 글자 하나로 다시 계산한 값이다(스타일 가이드 기본값은 같은 쪽 색 스킴 글자 모두로 계산했다). */
{
  const picks: [string, string][] = [
    ['foundations:aurora-yellow', 'success'],
    ['foundations:aurora-yellow', 'warning'],
    ['sg:minimal-saas-01/default', 'success'],
    ['sg:minimal-saas-01/dark', 'warning'],
  ];
  const sep = (a: string, b: string) => (contrastRatio(a, b) ?? 0).toFixed(2);
  for (const step of [true, false]) {
    let t = '<table><tr><th>색 스킴 · 색</th><th>쉴 때 · 올림</th><th>두 바탕끼리 대비</th></tr>';
    for (const [id, c] of picks) {
      const r = rowOf(id, c);
      const page = pageOf(id);
      // 규칙이 없으면 옛 마우스 올림 바탕을 이 색 스킴의 새 글자와 4.5 가 되는 곳까지만 옮긴다(이미 되면 그대로).
      const hover = step ? r.after.hover : moveAway(r.before.hover, r.after.foreground);
      t += `<tr><td class="id">${esc(id.replace(/^(sg|foundations):/, ''))} · ${c}</td><td>${pageBox(page, solidPair(r.after.base, hover, r.after.foreground, page))}</td><td>${sep(r.after.base, hover)} : 1</td></tr>`;
    }
    figs[step ? '2a-hover-step' : '2b-no-step'] = doc(
      step ? '추천 · 마우스 올림 바탕을 떨어뜨린다(지금)' : '떨어뜨리지 않는다 — 두 바탕 모두 4.5 를 막 넘는 곳까지만 옮긴다',
      step ? '마우스 올림 바탕을 글자에서 더 먼 쪽으로 옮겨, 고치기 전 두 바탕 사이 대비(1.2 까지)를 지킵니다.' : '같은 칸에서 두 바탕을 4.5 를 막 넘는 곳까지만 옮기면 둘이 거의 같아집니다. 1.05 아래면 눈으로 차이가 잘 안 보입니다. 이 색 스킴 글자 하나로 다시 계산한 값입니다.',
      t + '</table>',
    );
  }
}

/* 3 — outline 글자로 쓸 때 내려간 8곳 */
{
  let t = '<table><tr><th>색 스킴</th><th>쉴 때 글자(브랜드 색, 안 바꿈)</th><th>마우스 올림 글자 · 앞</th><th>마우스 올림 글자 · 뒤</th></tr>';
  for (const line of values.summary.asPageText.downList as string[]) {
    const id = line.split(' ')[0];
    const r = rowOf(id, 'primary');
    const page = pageOf(id);
    const out = (c: string, label: string) => pageBox(page, chip(page, c, label, page, c));
    t += `<tr><td class="id">${esc(id.slice(3))}</td><td>${out(r.after.base, 'outline')}</td><td>${out(r.before.hover, '올림')}</td><td>${out(r.after.hover, '올림')}</td></tr>`;
  }
  figs['3-outline-hover'] = doc('outline · ghost · link 버튼 글자로 쓸 때 — 내려간 8곳', 'primary 의 바탕 · 마우스 올림 바탕 색을 화면 바탕 위 글자로 칠했습니다(Button 의 outline · ghost · link 가 이렇게 씁니다). 쉴 때 글자(브랜드 색)는 이번에 안 바꿨고, 고치기 전부터 4.5 아래입니다.', t + '</table>');
}

/* 4 — 모티프 CSS 가 덮는 버튼 */
{
  const decls = (css: string, selector: string): Record<string, string> => {
    const out: Record<string, string> = {};
    for (const m of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      if (!m[1].split(',').map((s) => s.trim().replace(/\s+/g, ' ')).includes(selector)) continue;
      for (const raw of m[2].split(';')) {
        const i = raw.indexOf(':');
        const prop = raw.slice(0, i).trim().toLowerCase();
        if (prop === 'color' || prop === 'background') out[prop] = raw.slice(i + 1).replace(/!important/i, '').trim();
      }
    }
    return out;
  };
  const resolveVars = (value: string, vars: Record<string, string>) => {
    let v = value;
    for (let i = 0; i < 8 && v.includes('var('); i++) v = v.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*((?:[^()]|\([^()]*\))*))?\)/g, (_m, n: string, fb?: string) => vars[n] ?? (fb ?? '').trim());
    return v;
  };
  const ids = ['sg:kawaii-pastel-01/default', 'sg:neumorphism-soft-01/default', 'sg:retro70s-warm-01/dark', 'sg:scandi-warm-01/default', 'sg:maximalism-dopamine-01/dark', 'sg:frutiger-aero-glossy-01/dark'];
  let t = '<table><tr><th>색 스킴</th><th>게이트가 잰 토큰 · primary</th><th>모티프 CSS 가 칠하는 버튼(색 · 변형 모두)</th></tr>';
  for (const id of ids) {
    const { sg, p } = presetOf(id);
    const css: string = motif.motifCssOf(sg.wrapperComponents);
    const cls = css.match(/\.(bbangto-[\w-]*btn)\b/)![1];
    const vars = { ...flattenToCSSVars(p.foundations), ...(p.extendedFoundations ?? {}) };
    const sem = p.foundations.semantic;
    const page = sem.background.base;
    const rest = decls(css, `.${cls}`);
    const hov = { ...rest, ...decls(css, `.${cls}:hover`) };
    const bg = (d: Record<string, string>, tok: string) => (d.background ? resolveVars(d.background, vars) : tok);
    const fg = (d: Record<string, string>, tok: string) => (d.color ? resolveVars(d.color, vars) : tok);
    const tokPair = solidPair(sem.primary.base, sem.primary.hover, sem.primary.foreground, page);
    const motifPair = `<span class="pair">${chip(bg(rest, sem.primary.base), fg(rest, sem.primary.foreground), '쉴 때', page)}${chip(bg(hov, sem.primary.hover), fg(hov, sem.primary.foreground), '올림', page)}</span>`;
    t += `<tr><td class="id">${esc(id.slice(3))}<i>.${esc(cls)}</i></td><td>${pageBox(page, tokPair)}</td><td>${pageBox(page, motifPair)}</td></tr>`;
  }
  figs['4-motif'] = doc('모티프 CSS 가 덮는 버튼 — 게이트가 안 잰 자리', '모티프 래퍼는 그 스타일 가이드의 모든 Button 에 클래스를 붙이고, 그 CSS 가 글자 · 바탕을 !important 로 칠하면 토큰 색을 덮습니다. 오른쪽은 CSS 규칙만 읽은 어림값입니다(브라우저로는 확인 안 함).', t + '</table>');
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 960, height: 400 }, deviceScaleFactor: 1 });
for (const [name, html] of Object.entries(figs)) {
  const f = join(OUT, `${name}.html`);
  writeFileSync(f, html);
  await page.goto('file://' + f);
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.screenshot({ path: join(OUT, `${name}.png`), fullPage: true });
  console.log(`${name}.png ${h}px`);
}
await browser.close();
