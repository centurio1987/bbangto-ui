/**
 * KAN-093 검토 1 · 2 를 반영한 결과 그림 — 고치기 전과 고친 뒤를 나란히 칠한다. 한 번 쓰고 마는 스크립트다.
 *
 *   cd packages/style-guide-catalog && node_modules/.bin/tsx --conditions=bbangto-source ../../KANBAN/docs/page-text-contrast/result-figs.mts
 *     → 같은 폴더의 review/ 에 그림(PNG)을 쓰고, 수는 표준 출력으로 낸다.
 *
 * 5. core dark 상태색 — subtle 을 화면 바탕 쪽으로 바꾸기 전과 뒤의 버튼 글자, 그 subtle 을 바탕으로 쓰는 다른 부품의 글자 대비.
 * 6. soft 버튼 — 글자를 subtle 위 base 로 쓰던 때(이 카드 전)와 text 로 바꾼 뒤. 마우스 올림은 글자 대신 테두리로 보인다.
 *
 * 「고치기 전」 subtle 은 values.json 의 subtle 칸 before 값(없으면 지금 값)이고, 고치기 전 글자는 base(soft) · hover(soft 올림)다.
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
const fnd = await import(join(ROOT, 'packages/foundations/src/index.ts'));
const sgc = await import(join(ROOT, 'packages/style-guide-catalog/src/index.ts'));
const { chromium } = await import(join(ROOT, 'apps/storybook/node_modules/playwright/index.mjs'));
const { parseColor, extractColors, surfaceColors, compositeOver, contrastRatio, withTextTokens } = tokens;
type RGBA = { r: number; g: number; b: number; a: number };
type Sem = Record<string, Record<string, string>>;
const MIN = 4.5;
const P = (s: string) => parseColor(s) as RGBA;
const grounds = (sem: Sem): RGBA[] => {
  const s = surfaceColors({ base: sem.background.base, elevated: sem.background.elevated });
  return [...s.base, ...s.elevated];
};
const layerOver = (layer: string, g: RGBA[]): RGBA[] =>
  extractColors(layer).flatMap((h: RGBA) => (h.a >= 1 ? [h] : g.map((x) => compositeOver(h, x))));
const worst = (fg: string, bgs: RGBA[]) => Math.min(...bgs.map((b) => contrastRatio(P(fg), b) ?? 0));

const values = JSON.parse(readFileSync(join(HERE, 'values.json'), 'utf8'));
const sets: { id: string; sem: Sem }[] = [
  { id: 'core:light', sem: core.lightFoundation.semantic },
  { id: 'core:dark', sem: core.darkFoundation.semantic },
  { id: 'core:high-contrast', sem: core.highContrastFoundation.semantic },
];
for (const [slug, f] of Object.entries(fnd.foundationCatalog) as [string, { semantic: Sem }][]) sets.push({ id: `foundations:${slug}`, sem: f.semantic });
for (const sg of sgc.styleGuideCatalog) {
  const presets = sg.foundationPresets?.length ? sg.foundationPresets : [{ key: 'default', foundations: sg.foundations }];
  for (const p of presets) sets.push({ id: `sg:${sg.name}/${p.key}`, sem: p.foundations.semantic });
}
const semOf = (id: string) => withTextTokens(sets.find((s) => s.id === id)!.sem) as Sem;
const subtleBefore = (id: string, c: string, now: string) =>
  values.results.find((r: { id: string }) => r.id === id)?.cells.find((x: { color: string; key: string }) => x.color === c && x.key === 'subtle')?.before ?? now;
/** 고치기 전 core dark 화면 위 글자(S7 커밋의 값). */
const CORE_DARK_TEXT_BEFORE: Record<string, string> = { error: '#ffe1e1', success: '#95f0b4', warning: '#ffe7c8' };

// ── 그림 틀(review-figs.mts 와 같다) ─────────────────────────────────────────────────
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const num = (r: number) => `<b class="${r + 1e-9 < MIN ? 'bad' : ''}">${r.toFixed(2)}</b>`;
const chip = (label: string, fg: string, bg: string | null, r: number, border?: string) =>
  `<span class="chip" style="color:${esc(fg)};${bg ? `background:${esc(bg)};` : ''}${border ? `box-shadow:inset 0 0 0 1px ${esc(border)};` : ''}">${esc(label)}${num(r)}</span>`;
const CSS = `body{margin:0;padding:20px;width:920px;font:13px/1.45 system-ui,sans-serif;background:#fff;color:#111}
h1{font-size:16px;margin:0 0 4px}h2{font-size:13px;margin:14px 0 4px}p{margin:0 0 12px;color:#444;font-size:12px}
table{border-collapse:collapse;width:100%}th,td{padding:5px 6px;border-top:1px solid #ddd;vertical-align:middle;text-align:left}
th{font-weight:600;font-size:11px;color:#555}td.set{font-weight:600;font-size:12px;white-space:nowrap}
.chip{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border-radius:6px;font-weight:600;white-space:nowrap;font-size:12px;margin-right:4px}
.chip b{font-weight:500;font-size:11px;opacity:.85}.chip b.bad{outline:2px solid #e00;border-radius:3px;padding:0 2px;opacity:1}
.page{padding:6px;border-radius:8px;display:inline-block}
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

// ── 5. core dark 상태색 ─────────────────────────────────────────────────────────────
{
  const sem = semOf('core:dark');
  const g = grounds(sem);
  const pageBg = sem.background.base;
  const rows: string[] = [];
  const parts: string[] = [];
  for (const c of ['error', 'success', 'warning']) {
    const base = sem[c].base;
    const subB = subtleBefore('core:dark', c, sem[c].subtle);
    const subA = sem[c].subtle;
    const txtB = CORE_DARK_TEXT_BEFORE[c];
    const txtA = sem[c].text;
    const cell = (txt: string, sub: string, softFg: string) =>
      `<div class="page" style="background:${esc(pageBg)}">${chip('쉴 때', txt, null, worst(txt, g))}${chip('올림', txt, sub, worst(txt, layerOver(sub, g)))}${chip('soft', softFg, sub, worst(softFg, layerOver(sub, g)))}</div>`;
    console.log(`5. core:dark ${c} subtle ${subB} → ${subA} · text ${txtB} → ${txtA} · soft ${worst(base, layerOver(subB, g)).toFixed(2)} → ${worst(txtA, layerOver(subA, g)).toFixed(2)}`);
    rows.push(`<tr><td class="set">${c}<div class="lbl">base ${base}</div></td><td>${cell(txtB, subB, base)}<div class="lbl">text ${txtB} · subtle ${subB}</div></td><td>${cell(txtA, subA, txtA)}<div class="lbl">text ${txtA}${txtA.toLowerCase() === base.toLowerCase() ? '(base 그대로)' : ''} · subtle ${subA}</div></td></tr>`);
    // subtle 을 바탕으로 쓰는 다른 부품의 글자(packages/core/src/components 에서 읽은 짝)
    const comps: [string, string][] = [
      ['Badge subtle · active', sem[c].active],
      ['SectionMessage · 기본 글자', sem.foreground.base],
      ...(c === 'error' ? ([['Tooltip error · base', sem[c].base]] as [string, string][]) : []),
      ['GlobalBanner · foreground', sem[c].foreground],
    ];
    const chips = comps.map(([label, fg]) => {
      const b = contrastRatio(P(fg), P(subB)) ?? 0;
      const a = contrastRatio(P(fg), P(subA)) ?? 0;
      console.log(`5. 부품 ${c} ${label} ${b.toFixed(2)} → ${a.toFixed(2)}`);
      return `<div style="margin:2px 0">${chip(label, fg, subB, b)} → ${chip(label, fg, subA, a)}</div>`;
    });
    parts.push(`<tr><td class="set">${c}</td><td>${chips.join('')}</td></tr>`);
  }
  await shot('5-core-dark-after', 'core dark 상태색 — subtle 을 화면 바탕 쪽으로 바꾸기 전 · 뒤',
    '위 표는 버튼 글자입니다. 「쉴 때」는 화면 바탕 위 글자, 「올림」은 마우스를 올렸을 때 subtle 위 글자, 「soft」는 soft 버튼(전: subtle 위 base, 뒤: subtle 위 text)입니다. 아래 표는 같은 subtle 을 바탕으로 쓰는 다른 부품의 글자이고, 화살표 왼쪽이 전, 오른쪽이 뒤입니다. 빨간 테두리는 4.5 아래입니다.',
    `<table><tr><th>색</th><th>고치기 전</th><th>고친 뒤</th></tr>${rows.join('')}</table><h2>같은 subtle 위 다른 부품의 글자 (dark)</h2><table>${parts.join('')}</table>`);
}

// GlobalBanner 는 subtle 위에 <색>.foreground 를 쓴다 — 세 테마에서 지금 짝과, 기본 글자색으로 바꿨을 때.
{
  const trs: string[] = [];
  for (const id of ['core:light', 'core:dark', 'core:high-contrast']) {
    const sem = semOf(id);
    const rows = ['primary', 'error', 'success', 'warning'].map((c) =>
      `${c} ${(contrastRatio(P(sem[c].foreground), P(sem[c].subtle)) ?? 0).toFixed(2)} · 기본 글자색 ${(contrastRatio(P(sem.foreground.base), P(sem[c].subtle)) ?? 0).toFixed(2)}`);
    console.log(`5. GlobalBanner ${id} — ${rows.join(' | ')}`);
    const cols = ['primary', 'error', 'success', 'warning'].map((c) => {
      const sub = sem[c].subtle;
      const now = contrastRatio(P(sem[c].foreground), P(sub)) ?? 0;
      const alt = contrastRatio(P(sem.foreground.base), P(sub)) ?? 0;
      return `<td><div class="page" style="background:${esc(sem.background.base)}">${chip('지금', sem[c].foreground, sub, now)}${chip('기본 글자색', sem.foreground.base, sub, alt)}</div></td>`;
    });
    trs.push(`<tr><td class="set">${esc(id)}</td>${cols.join('')}</tr>`);
  }
  await shot('7-global-banner', 'GlobalBanner 글자 — 지금(<색>.foreground) · 기본 글자색(foreground.base)으로 바꿨을 때',
    '칩마다 GlobalBanner 한 줄입니다(바탕 subtle). 「지금」은 solid 버튼 글자용 <색>.foreground, 「기본 글자색」은 foreground.base 입니다. core dark 는 검토 1 을 반영한 subtle 입니다. 빨간 테두리는 4.5 아래입니다.',
    `<table><tr><th>테마</th><th>primary</th><th>error</th><th>success</th><th>warning</th></tr>${trs.join('')}</table>`);
}

// ── 6. soft 버튼 ───────────────────────────────────────────────────────────────────
{
  let beforeOk = 0;
  let hoverOk = 0;
  let afterOk = 0;
  let n = 0;
  for (const { id } of sets) {
    const sem = semOf(id);
    const g = grounds(sem);
    for (const c of ['primary', 'error', 'success', 'warning', 'neutral']) {
      n++;
      const neutral = c === 'neutral';
      const subA = neutral ? sem.background.sunken : sem[c].subtle;
      const subB = neutral ? subA : subtleBefore(id, c, subA);
      const fgB = neutral ? sem.border.strong : sem[c].base;
      const hvB = neutral ? sem.border.focus : sem[c].hover;
      const fgA = neutral ? sem.foreground.base : sem[c].text;
      if (worst(fgB, layerOver(subB, g)) + 1e-9 >= MIN) beforeOk++;
      if (worst(hvB, layerOver(subB, g)) + 1e-9 >= MIN) hoverOk++;
      if (worst(fgA, layerOver(subA, g)) + 1e-9 >= MIN) afterOk++;
    }
  }
  console.log(`6. soft ${n}칸 — 4.5 이상: 이 카드 전 쉴 때 ${beforeOk} · 올림(hover 글자) ${hoverOk} → 뒤 쉴 때 · 올림 ${afterOk}`);
  const ids = ['core:light', 'core:dark', 'sg:minimal-saas-01/dark', 'sg:cyberpunk-hud-01/default'];
  const rows = ids.map((id) => {
    const sem = semOf(id);
    const g = grounds(sem);
    const cols = ['primary', 'error', 'warning', 'neutral'].map((c) => {
      const neutral = c === 'neutral';
      const subA = neutral ? sem.background.sunken : sem[c].subtle;
      const subB = neutral ? subA : subtleBefore(id, c, subA);
      const fgB = neutral ? sem.border.strong : sem[c].base;
      const hvB = neutral ? sem.border.focus : sem[c].hover;
      const fgA = neutral ? sem.foreground.base : sem[c].text;
      const border = neutral ? sem.border.strong : sem[c].base;
      return `<td><div class="page" style="background:${esc(sem.background.base)}">${chip('전', fgB, subB, worst(fgB, layerOver(subB, g)))}${chip('전 올림', hvB, subB, worst(hvB, layerOver(subB, g)))}</div><br><div class="page" style="background:${esc(sem.background.base)};margin-top:4px">${chip('뒤', fgA, subA, worst(fgA, layerOver(subA, g)))}${chip('뒤 올림', fgA, subA, worst(fgA, layerOver(subA, g)), border)}</div></td>`;
    });
    return `<tr><td class="set">${esc(id)}</td>${cols.join('')}</tr>`;
  });
  await shot('6-soft-after', 'soft 버튼 — 이 카드 전 · 글자를 text 로 바꾼 뒤',
    `칸마다 위가 이 카드 전(subtle 위 base, 마우스를 올리면 hover 색 글자), 아래가 뒤(subtle 위 text, 마우스를 올려도 글자는 그대로고 그 색 base 테두리가 나타남)입니다. 232벌 ${n}칸 가운데 4.5 이상은 전 쉴 때 ${beforeOk} · 전 올림 ${hoverOk}칸, 뒤 ${afterOk}칸입니다. 빨간 테두리는 4.5 아래입니다.`,
    `<table><tr><th>색 스킴</th><th>primary</th><th>error</th><th>warning</th><th>neutral</th></tr>${rows.join('')}</table>`);
}
await browser.close();
