/**
 * KAN-092 S7 — 전후 그림. values.json 의 고치기 전 · 뒤 값으로 대표 벌의 solid 다섯 색을 쉴 때 · 마우스 올림으로 칠해
 * before-after.html 과 before-after.png 를 만든다. 토큰 값을 그린 그림이다(컴포넌트 화면은 Storybook 「Solid Text Contrast」).
 *
 *   cd packages/style-guide-catalog && node_modules/.bin/tsx --conditions=bbangto-source ../../KANBAN/docs/solid-fill-contrast/render.mts
 *
 * neutral 은 토큰을 고치지 않았고 짝만 바뀌었다 — 앞은 테두리 색 바탕(border.strong · border.focus) 위 기본 글자,
 * 뒤는 기본 글자색 바탕(foreground.base · foreground.muted) 위 반전 글자다.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '../../..');
const tokens = await import(join(ROOT, 'packages/tokens/src/index.ts'));
const core = await import(join(ROOT, 'packages/core/src/foundations/index.ts'));
const fnd = await import(join(ROOT, 'packages/foundations/src/index.ts'));
const sgc = await import(join(ROOT, 'packages/style-guide-catalog/src/index.ts'));
const { chromium } = await import(join(ROOT, 'apps/storybook/node_modules/playwright/index.mjs'));
const { contrastRatio, SOLID_FILL_CONTRAST_MIN: MIN } = tokens;

const PICK = [
  'core:light', 'core:dark', 'core:high-contrast',
  'foundations:amber-light', 'foundations:aurora-yellow', 'foundations:cosmonaut', 'foundations:acid-mint',
  'sg:minimal-saas-01/default', 'sg:minimal-saas-01/dark', 'sg:neobrutalism-editorial-01/default', 'sg:blueprint-technical-01/default',
];

type Sem = Record<string, Record<string, string>>;
function semanticOf(id: string): Sem {
  if (id.startsWith('core:')) {
    const k = id.slice(5);
    return (k === 'light' ? core.lightFoundation : k === 'dark' ? core.darkFoundation : core.highContrastFoundation).semantic;
  }
  if (id.startsWith('foundations:')) return fnd.foundationCatalog[id.slice(12)].semantic;
  const [name, key] = id.slice(3).split('/');
  const sg = sgc.styleGuideCatalog.find((s: { name: string }) => s.name === name);
  const p = sg.foundationPresets?.find((x: { key: string }) => x.key === key) ?? { foundations: sg.foundations };
  return p.foundations.semantic;
}

const values = JSON.parse(readFileSync(join(HERE, 'values.json'), 'utf8'));
const rowsOf = (id: string) => values.results.find((r: { id: string }) => r.id === id).rows as {
  color: string; before: Record<string, string>; after: Record<string, string>;
}[];

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const chip = (bg: string, fg: string, label: string) => {
  const r = contrastRatio(fg, bg) ?? 0;
  const bad = r + 1e-9 < MIN;
  return `<div class="chip" style="background:${esc(bg)};color:${esc(fg)}">${esc(label)}<b class="${bad ? 'bad' : ''}">${r.toFixed(2)}</b></div>`;
};

const COLORS = ['primary', 'error', 'success', 'warning', 'neutral'];
let html = `<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><title>KAN-092 solid 버튼 전후</title><style>
body{margin:0;padding:24px;font:13px/1.4 system-ui,sans-serif;background:#fff;color:#111}
h1{font-size:18px;margin:0 0 4px}p{margin:0 0 16px;color:#444}
table{border-collapse:collapse}th,td{padding:6px 8px;border-top:1px solid #ddd;vertical-align:middle;text-align:left}
th{font-weight:600;font-size:12px;color:#444}td.set{font-weight:600;white-space:nowrap}
.pair{display:flex;gap:4px}.chip{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:6px;font-weight:600;white-space:nowrap;font-size:12px}
.chip b{font-weight:500;font-size:11px;opacity:.85}.chip b.bad{outline:2px solid #e00;border-radius:3px;padding:0 2px;opacity:1}
.page{padding:6px;border-radius:8px}.lbl{font-size:11px;color:#666}
</style><h1>solid 버튼 — 고치기 전 · 뒤 (KAN-092)</h1>
<p>칸마다 위가 고치기 전, 아래가 고친 뒤입니다. 칩 하나가 [쉴 때 | 마우스 올림] 짝이고, 숫자는 글자 대비입니다. 빨간 테두리는 4.5 아래. 칩 뒤 바탕은 그 벌의 화면 바탕(background.base)입니다.</p>
<table><tr><th>벌</th>${COLORS.map((c) => `<th>${c}</th>`).join('')}</tr>`;

for (const id of PICK) {
  const sem = semanticOf(id);
  const page = sem.background.base;
  const cell = (b: { bg: string; hover: string; fg: string }) =>
    `<div class="pair">${chip(b.bg, b.fg, '쉴 때')}${chip(b.hover, b.fg, '올림')}</div>`;
  const tds = COLORS.map((c) => {
    let before, after;
    if (c === 'neutral') {
      before = { bg: sem.border.strong, hover: sem.border.focus, fg: sem.foreground.base };
      after = { bg: sem.foreground.base, hover: sem.foreground.muted, fg: sem.foreground.inverse };
    } else {
      const r = rowsOf(id).find((x) => x.color === c)!;
      before = { bg: r.before.base, hover: r.before.hover, fg: r.before.foreground };
      after = { bg: r.after.base, hover: r.after.hover, fg: r.after.foreground };
    }
    return `<td><div class="page" style="background:${esc(page)}">${cell(before)}<div style="height:4px"></div>${cell(after)}</div></td>`;
  });
  html += `<tr><td class="set">${esc(id)}<div class="lbl">앞 / 뒤</div></td>${tds.join('')}</tr>`;
}
html += '</table></html>\n';
writeFileSync(join(HERE, 'before-after.html'), html);

const browser = await chromium.launch();
const pageH = await browser.newPage({ viewport: { width: 1500, height: 900 }, deviceScaleFactor: 1 });
await pageH.goto('file://' + join(HERE, 'before-after.html'));
await pageH.screenshot({ path: join(HERE, 'before-after.png'), fullPage: true });
await browser.close();
console.log('before-after.html · before-after.png');
