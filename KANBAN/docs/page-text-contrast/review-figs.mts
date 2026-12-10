/**
 * KAN-093 검토 근거 — 검토서 판단 항목의 그림과 수를 만든다. 한 번 쓰고 마는 스크립트다.
 *
 *   cd packages/style-guide-catalog && node_modules/.bin/tsx --conditions=bbangto-source ../../KANBAN/docs/page-text-contrast/review-figs.mts
 *     → 같은 폴더의 review/ 에 그림(PNG)을 쓰고, 수는 표준 출력으로 낸다.
 *
 * 1. 스타일 가이드 상태색 text 기본값 — 지금(벌마다 가운데 값, 더 옮길 곳은 파일)과 처음 규칙(벌마다 가장 많이 옮긴 값).
 * 2. core dark 의 error · warning text — 지금(subtle 그대로)과, subtle 을 짙게 바꿨을 때의 text.
 * 3. soft 버튼 — 어두운 색 스킴에서 고치기 전(밝은 subtle 위 base) · 지금(짙은 subtle 위 base) · 글자를 text 로 바꿨을 때.
 * 4. 어두운 화면 subtle 기본값 — 계획 때 계산한 값(#141414 에 20%)과 지금 값(#1E1E1E 에 30%)의 마우스 올림.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '../../..');
const OUT = join(HERE, 'review');
mkdirSync(OUT, { recursive: true });
const tokens = await import(join(ROOT, 'packages/tokens/src/index.ts'));
const core = await import(join(ROOT, 'packages/core/src/foundations/index.ts'));
const sgc = await import(join(ROOT, 'packages/style-guide-catalog/src/index.ts'));
const { chromium } = await import(join(ROOT, 'apps/storybook/node_modules/playwright/index.mjs'));
const { parseColor, extractColors, surfaceColors, compositeOver, contrastRatio, relativeLuminance } = tokens;
type RGBA = { r: number; g: number; b: number; a: number };
type Sem = Record<string, Record<string, string>>;
const MIN = 4.5;

const P = (s: string) => parseColor(s) as RGBA;
const mix = (a: RGBA, b: RGBA, t: number): RGBA => ({ r: a.r + (b.r - a.r) * t, g: a.g + (b.g - a.g) * t, b: a.b + (b.b - a.b) * t, a: 1 });
const hex = (c: RGBA) => '#' + [c.r, c.g, c.b].map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const WHITE = P('#FFFFFF');
const BLACK = P('#000000');
const grounds = (sem: Sem): RGBA[] => {
  const s = surfaceColors({ base: sem.background.base, elevated: sem.background.elevated });
  return [...s.base, ...s.elevated];
};
const layerOver = (layer: string, g: RGBA[]): RGBA[] =>
  extractColors(layer).flatMap((h: RGBA) => (h.a >= 1 ? [h] : g.map((x) => compositeOver(h, x))));
const worst = (fg: string, bgs: RGBA[]) => Math.min(...bgs.map((b) => contrastRatio(P(fg), b) ?? 0));
const gap = (layer: string, g: RGBA[]) => Math.min(...g.map((x) => Math.min(...layerOver(layer, [x]).map((h) => contrastRatio(h, x) ?? 0))));
function solve(base: string, need: RGBA[], dark: boolean) {
  for (let i = 0; i <= 50; i++) {
    const h = i === 0 ? base : hex(mix(P(base), dark ? WHITE : BLACK, i * 0.02));
    if (worst(h, need) + 1e-9 >= MIN) return { t: i * 0.02, hex: h };
  }
  return null;
}

function semOf(id: string): Sem {
  if (id.startsWith('core:')) return (id === 'core:dark' ? core.darkFoundation : core.lightFoundation).semantic;
  const [name, key] = id.slice(3).split('/');
  const sg = sgc.styleGuideCatalog.find((s: { name: string }) => s.name === name);
  const p = sg.foundationPresets?.find((x: { key: string }) => x.key === key) ?? { foundations: sg.foundations };
  return p.foundations.semantic;
}
const values = JSON.parse(readFileSync(join(HERE, 'values.json'), 'utf8'));

// ── 그림 틀 ────────────────────────────────────────────────────────────────────────
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const num = (r: number) => `<b class="${r + 1e-9 < MIN ? 'bad' : ''}">${r.toFixed(2)}</b>`;
const chip = (label: string, fg: string, bg: string | null, r: number) =>
  `<span class="chip" style="color:${esc(fg)};${bg ? `background:${esc(bg)}` : ''}">${esc(label)}${num(r)}</span>`;
const CSS = `body{margin:0;padding:20px;width:920px;font:13px/1.45 system-ui,sans-serif;background:#fff;color:#111}
h1{font-size:16px;margin:0 0 4px}p{margin:0 0 12px;color:#444;font-size:12px}
table{border-collapse:collapse;width:100%}th,td{padding:5px 6px;border-top:1px solid #ddd;vertical-align:middle;text-align:left}
th{font-weight:600;font-size:11px;color:#555}td.set{font-weight:600;font-size:12px;white-space:nowrap}
.chip{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border-radius:6px;font-weight:600;white-space:nowrap;font-size:12px;margin-right:4px}
.chip b{font-weight:500;font-size:11px;opacity:.85}.chip b.bad{outline:2px solid #e00;border-radius:3px;padding:0 2px;opacity:1}
.page{padding:6px;border-radius:8px;display:inline-block}.card{padding:6px;border-radius:6px;display:inline-block}
.lbl{font-size:11px;color:#666;font-weight:400}code{font-size:11px}`;
const browser = await chromium.launch();
async function shot(name: string, title: string, lead: string, body: string) {
  const html = `<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><title>${esc(title)}</title><style>${CSS}</style><h1>${esc(title)}</h1><p>${lead}</p>${body}</html>`;
  const f = join(OUT, `${name}.html`);
  writeFileSync(f, html);
  const page = await browser.newPage({ viewport: { width: 960, height: 100 }, deviceScaleFactor: 1 });
  await page.goto('file://' + f);
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.screenshot({ path: join(OUT, `${name}.png`), fullPage: true });
  await page.close();
  console.log(`${name}.png 높이 ${h}`);
}

// ── 1. 스타일 가이드 상태색 text 기본값 ─────────────────────────────────────────────────
{
  // 벌마다 색 스킴이 따로 맞춘 값의 분포 — 기본값(가운데 값)을 받는 곳과 파일에서 덮어쓴 곳.
  for (const [k, d] of Object.entries(values.sgDefaultText) as [string, { t: number; hex: string | null; members: number }][]) {
    const [side, grp] = k.split('|');
    const c = grp.split(':')[0];
    const own = values.results.filter((r: { id: string; dark: boolean; cells: { color: string; key: string; why: string }[] }) =>
      r.id.startsWith('sg:') && r.dark === (side === 'dark') && r.cells.some((x) => x.color === c && x.key === 'text' && x.why === '기본값에서 뺀 칸')).length;
    console.log(`1. ${side === 'dark' ? '어두운' : '밝은'} 화면 · ${grp} — 기본값 ${d.hex ?? '없음(base)'} (${Math.round(d.t * 100)}%), 같은 벌 ${d.members}곳 가운데 파일에서 덮어쓴 곳 ${own}`);
  }
  const FIRST: Record<string, string> = { 'dark|error': '#EC9690', 'dark|success': '#67BE97', 'dark|warning': '#E99D5C', 'light|error': '#BB271C', 'light|success': '#066F40', 'light|warning': '#9B4902' };
  const ids = ['sg:minimal-saas-01/dark', 'sg:aurora-gradient-01/default', 'sg:minimal-saas-01/default', 'sg:claymorphism-playful-01/default'];
  const rows = ids.map((id) => {
    const sem = semOf(id);
    const g = grounds(sem);
    const r = values.results.find((x: { id: string }) => x.id === id);
    const side = r.dark ? 'dark' : 'light';
    const cols = ['error', 'success', 'warning'].map((c) => {
      const t = sem[c].text ?? sem[c].base;
      const hov = layerOver(sem[c].subtle, g);
      const own = r.cells.find((x: { color: string; key: string }) => x.color === c && x.key === 'text');
      const from = own ? '파일' : r.defaultText?.[c] ? '기본값' : 'base 그대로';
      const first = FIRST[`${side}|${c}`];
      const line = (fg: string) => `${chip('쉴 때', fg, null, worst(fg, g))}${chip('올림', fg, sem[c].subtle, worst(fg, hov))}`;
      return `<td><div class="page" style="background:${esc(sem.background.base)}">${line(t)}</div><div class="lbl">지금 ${t} · ${from}</div>` +
        `<div class="page" style="background:${esc(sem.background.base)}">${line(first)}</div><div class="lbl">처음 규칙 ${first}</div></td>`;
    });
    return `<tr><td class="set">${esc(id)}<div class="lbl">${r.dark ? '어두운 화면' : '밝은 화면'}</div></td>${cols.join('')}</tr>`;
  });
  await shot('1-status-text-default', '스타일 가이드 상태색 글자 — 지금(가운데 값 기본값) · 처음 규칙(가장 많이 옮긴 값)',
    '칸마다 위가 지금, 아래가 처음 규칙의 기본값입니다. 숫자는 화면 · 카드 바탕 가운데 낮은 쪽의 글자 대비이고, 빨간 테두리는 4.5 아래입니다. 「파일」은 그 색 스킴 파일에서 덮어쓴 값입니다.',
    `<table><tr><th>색 스킴</th><th>error</th><th>success</th><th>warning</th></tr>${rows.join('')}</table>`);
}

// ── 2. core dark error · warning ───────────────────────────────────────────────────
{
  const sem = semOf('core:dark');
  const g = grounds(sem);
  const rows: string[] = [];
  for (const c of ['error', 'warning', 'primary', 'success']) {
    const base = sem[c].base;
    const alt = hex(mix(P(sem.background.base), P(base), 0.3));
    const altText = solve(base, [...g, ...layerOver(alt, g)], true)!;
    const cur = sem[c].text;
    const curT = values.results.find((r: { id: string }) => r.id === 'core:dark').cells.find((x: { color: string; key: string }) => x.color === c && x.key === 'text');
    const curSolve = solve(base, [...g, ...layerOver(sem[c].subtle, g)], true)!;
    console.log(`2. core:dark ${c} base ${base} subtle ${sem[c].subtle} → text ${cur} (${(curSolve.t * 100).toFixed(0)}%) · subtle 을 화면 바탕에 base 30%(${alt}, 바탕과 ${gap(alt, g).toFixed(2)})로 바꾸면 text ${altText.hex} (${(altText.t * 100).toFixed(0)}%) · soft 쉴 때 지금 ${worst(base, layerOver(sem[c].subtle, g)).toFixed(2)} · 바꾸면 ${worst(base, layerOver(alt, g)).toFixed(2)}${curT ? '' : ''}`);
    const cell = (fg: string, sub: string) => `<div class="page" style="background:${esc(sem.background.base)}">${chip('쉴 때', fg, null, worst(fg, g))}${chip('올림', fg, sub, worst(fg, layerOver(sub, g)))}${chip('soft', base, sub, worst(base, layerOver(sub, g)))}</div>`;
    rows.push(`<tr><td class="set">${c}<div class="lbl">base ${base}</div></td><td>${cell(cur, sem[c].subtle)}<div class="lbl">text ${cur} (${(curSolve.t * 100).toFixed(0)}%) · subtle ${sem[c].subtle}</div></td><td>${cell(altText.hex, alt)}<div class="lbl">text ${altText.hex} (${(altText.t * 100).toFixed(0)}%) · subtle ${alt}</div></td></tr>`);
  }
  await shot('2-core-dark', 'core dark — subtle 을 그대로 둔 지금 · subtle 을 짙게 바꿨을 때',
    '왼쪽은 지금입니다. subtle 이 중간 밝기라 그 위에서 4.5 를 넘기려고 글자를 흰색 쪽으로 많이 옮겼습니다. 오른쪽은 subtle 을 화면 바탕에 base 30% 를 섞은 색으로 바꾸고 글자를 다시 맞춘 값입니다. 셋째 칩은 지금 그대로의 soft 버튼(subtle 위 base 글자)입니다.',
    `<table><tr><th>색</th><th>지금</th><th>subtle 을 짙게</th></tr>${rows.join('')}</table>`);
}

// ── 3. soft 버튼 ───────────────────────────────────────────────────────────────────
{
  const all: { id: string; c: string; before: number; now: number; text: number }[] = [];
  for (const r of values.results) {
    if (!r.id.startsWith('sg:')) continue;
    const sem = semOf(r.id);
    const g = grounds(sem);
    for (const cell of r.cells.filter((x: { key: string }) => x.key === 'subtle')) {
      const c = cell.color;
      all.push({ id: r.id, c, before: worst(sem[c].base, layerOver(cell.before, g)), now: worst(sem[c].base, layerOver(cell.after, g)), text: worst(sem[c].text ?? sem[c].base, layerOver(cell.after, g)) });
    }
  }
  const med = (a: number[]) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
  for (const c of ['error', 'success', 'warning', 'primary']) {
    const rr = all.filter((x) => x.c === c);
    if (rr.length) console.log(`3. soft ${c} ${rr.length}칸 — 가운데 고치기 전 ${med(rr.map((x) => x.before)).toFixed(2)} · 지금 ${med(rr.map((x) => x.now)).toFixed(2)} · text 로 ${med(rr.map((x) => x.text)).toFixed(2)}`);
  }
  console.log(`3. soft subtle 을 바꾼 ${all.length}칸 — 4.5 이상: 고치기 전 ${all.filter((x) => x.before >= MIN).length} · 지금 ${all.filter((x) => x.now >= MIN).length} · text 로 ${all.filter((x) => x.text >= MIN).length}`);
  const ids = ['sg:minimal-saas-01/dark', 'sg:cyberpunk-hud-01/default', 'sg:aurora-gradient-01/default'];
  const rows = ids.map((id) => {
    const sem = semOf(id);
    const g = grounds(sem);
    const r = values.results.find((x: { id: string }) => x.id === id);
    const cols = ['error', 'success', 'warning'].map((c) => {
      const before = r.cells.find((x: { color: string; key: string }) => x.color === c && x.key === 'subtle')?.before ?? sem[c].subtle;
      const t = sem[c].text ?? sem[c].base;
      return `<td><div class="page" style="background:${esc(sem.background.base)}">${chip('전', sem[c].base, before, worst(sem[c].base, layerOver(before, g)))}${chip('지금', sem[c].base, sem[c].subtle, worst(sem[c].base, layerOver(sem[c].subtle, g)))}${chip('text', t, sem[c].subtle, worst(t, layerOver(sem[c].subtle, g)))}</div></td>`;
    });
    return `<tr><td class="set">${esc(id)}</td>${cols.join('')}</tr>`;
  });
  await shot('3-soft', 'soft 버튼 — 어두운 색 스킴에서 고치기 전 · 지금 · 글자를 text 로 바꿨을 때',
    '칩마다 soft 버튼 하나입니다(바탕 subtle, 글자 색). 「전」은 밝은 subtle 위 base, 「지금」은 짙어진 subtle 위 base, 「text」는 짙어진 subtle 위 화면 위 글자 토큰입니다. 빨간 테두리는 4.5 아래입니다.',
    `<table><tr><th>색 스킴</th><th>error</th><th>success</th><th>warning</th></tr>${rows.join('')}</table>`);
}

// ── 4. 어두운 화면 subtle 기본값 ─────────────────────────────────────────────────────
{
  const BASES: Record<string, string> = { error: '#D92D20', success: '#209F66', warning: '#DD6B08' };
  const plan = (c: string) => hex(mix(P('#141414'), P(BASES[c]), 0.2));
  const now = (c: string) => hex(mix(P('#1E1E1E'), P(BASES[c]), 0.3));
  let planBad = 0, cells = 0, minPlan = 99, minNow = 99;
  for (const r of values.results) {
    if (!r.id.startsWith('sg:') || !r.dark) continue;
    const sem = semOf(r.id);
    const s = surfaceColors({ base: sem.background.base, elevated: sem.background.elevated });
    for (const cell of r.cells.filter((x: { key: string; why: string }) => x.key === 'subtle' && x.why !== '그 화면 바탕에 base 15%')) {
      cells++;
      const gp = Math.min(gap(plan(cell.color), s.base), gap(plan(cell.color), s.elevated));
      const gn = Math.min(gap(sem[cell.color].subtle, s.base), gap(sem[cell.color].subtle, s.elevated));
      if (gp + 1e-9 < 1.05) planBad++;
      minPlan = Math.min(minPlan, gp);
      minNow = Math.min(minNow, gn);
    }
  }
  console.log(`4. 어두운 화면 subtle ${cells}칸 — 계획 값(#141414 에 20%: ${['error', 'success', 'warning'].map(plan).join(' · ')})이면 바탕과 1.05 아래 ${planBad}칸, 최저 ${minPlan.toFixed(2)} · 지금 값(${['error', 'success', 'warning'].map(now).join(' · ')}) 최저 ${minNow.toFixed(2)}`);
  const ids = ['sg:minimal-saas-01/dark', 'sg:darkluxe-editorial-01/default', 'sg:radiant-glow-dark-01/default'];
  const rows = ids.map((id) => {
    const sem = semOf(id);
    const s = surfaceColors({ base: sem.background.base, elevated: sem.background.elevated });
    const cols = ['error', 'success', 'warning'].map((c) => {
      const t = sem[c].text ?? sem[c].base;
      const one = (sub: string, on: RGBA[]) => {
        const r = gap(sub, on);
        return `<span class="chip" style="color:${esc(t)};background:${esc(sub)}">올림<b class="${r + 1e-9 < 1.05 ? 'bad' : ''}">${r.toFixed(2)}</b></span>`;
      };
      return `<td><div class="page" style="background:${esc(sem.background.base)}">${one(plan(c), s.base)}${one(sem[c].subtle, s.base)}<div class="card" style="background:${esc(sem.background.elevated)}">${one(plan(c), s.elevated)}${one(sem[c].subtle, s.elevated)}</div></div></td>`;
    });
    return `<tr><td class="set">${esc(id)}</td>${cols.join('')}</tr>`;
  });
  await shot('4-dark-subtle', '어두운 화면 subtle 기본값 — 계획 값 · 지금 값의 마우스 올림 바탕',
    '칸마다 왼쪽 둘은 화면 바탕 위, 오른쪽 상자 안 둘은 카드 바탕 위입니다. 짝마다 앞이 계획 값(#141414 에 base 20%), 뒤가 지금 값(#1E1E1E 에 base 30%)이고, 숫자는 그 바탕과 마우스 올림 바탕 사이 대비이고(글자 대비가 아닙니다), 빨간 테두리는 1.05 아래입니다.',
    `<table><tr><th>색 스킴</th><th>error</th><th>success</th><th>warning</th></tr>${rows.join('')}</table>`);
}

await browser.close();
