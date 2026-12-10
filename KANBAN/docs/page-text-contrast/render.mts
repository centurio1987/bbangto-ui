/**
 * KAN-093 S7 — 전후 그림. 대표 벌의 화면 위 글자 버튼(ghost 모양: 쉴 때는 화면 바탕 위 글자, 마우스를 올리면 그 위에 subtle)을
 * 고치기 전 · 뒤 값으로 칠해 before-after.html 과 before-after.png 를 만든다. 토큰 값을 그린 그림이다(컴포넌트 화면은 Storybook
 * 「Page Text Contrast」).
 *
 *   cd packages/style-guide-catalog && node_modules/.bin/tsx --conditions=bbangto-source ../../KANBAN/docs/page-text-contrast/render.mts
 *
 * 고치기 전 값: 글자는 base(text 가 없던 때), subtle 은 values.json 의 「앞」 값(바꾼 칸) 또는 지금 값(안 바꾼 칸)이다. base 는
 * 이 카드에서 고치지 않았다. 숫자는 tokens 의 `pageTextContrast` 가 화면 바탕 · 카드 바탕 가운데 낮은 쪽으로 잰 ghost 의 대비다.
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
const { pageTextContrast, PAGE_TEXT_CONTRAST_MIN: MIN } = tokens;

const PICK = [
  'core:light', 'core:dark',
  'foundations:amber-light', 'foundations:web-blue', 'foundations:aurora-yellow',
  'sg:minimal-saas-01/default', 'sg:minimal-saas-01/dark', 'sg:glassmorphism-aurora-01/default',
  'sg:blueprint-technical-01/default', 'sg:swiss-international-01/default',
];
const COLORS = ['primary', 'error', 'success', 'warning'] as const;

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
const cellsOf = (id: string) => (values.results.find((r: { id: string }) => r.id === id)?.cells ?? []) as {
  color: string; key: string; before: string | null; after: string;
}[];

/** 고치기 전 semantic — text 를 지우고(base 로 채워진다) 바꾼 subtle 을 앞 값으로 돌린다. */
function beforeOf(id: string, sem: Sem): Sem {
  const out: Sem = { ...sem };
  for (const c of COLORS) {
    const { text: _drop, ...rest } = sem[c];
    out[c] = { ...rest };
    const sub = cellsOf(id).find((x) => x.color === c && x.key === 'subtle');
    if (sub?.before) out[c].subtle = sub.before;
  }
  return out;
}

/** ghost 의 쉴 때 · 마우스 올림 대비 — 화면 · 카드 바탕 가운데 낮은 쪽. */
function ghostRatios(sem: Sem, color: string) {
  const rows = pageTextContrast(sem).filter((r: { variant: string; color: string }) => r.variant === 'ghost' && r.color === color);
  const worst = (state: string) =>
    Math.min(...rows.filter((r: { state: string }) => r.state === state).map((r: { ratio: number | null }) => r.ratio ?? 0));
  return { rest: worst('rest'), hover: worst('hover') };
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const num = (r: number) => `<b class="${r + 1e-9 < MIN ? 'bad' : ''}">${r.toFixed(2)}</b>`;
const pair = (sem: Sem, color: string) => {
  const fg = sem[color].text ?? sem[color].base;
  const r = ghostRatios(sem, color);
  return `<div class="pair"><div class="chip" style="color:${esc(fg)}">쉴 때${num(r.rest)}</div>` +
    `<div class="chip" style="color:${esc(fg)};background:${esc(sem[color].subtle)}">올림${num(r.hover)}</div></div>`;
};

let html = `<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><title>KAN-093 화면 위 글자 버튼 전후</title><style>
body{margin:0;padding:24px;font:13px/1.4 system-ui,sans-serif;background:#fff;color:#111}
h1{font-size:18px;margin:0 0 4px}p{margin:0 0 16px;color:#444}
table{border-collapse:collapse}th,td{padding:6px 8px;border-top:1px solid #ddd;vertical-align:middle;text-align:left}
th{font-weight:600;font-size:12px;color:#444}td.set{font-weight:600;white-space:nowrap}
.pair{display:flex;gap:4px}.chip{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:6px;font-weight:600;white-space:nowrap;font-size:12px}
.chip b{font-weight:500;font-size:11px;opacity:.85}.chip b.bad{outline:2px solid #e00;border-radius:3px;padding:0 2px;opacity:1}
.page{padding:6px;border-radius:8px}.lbl{font-size:11px;color:#666}
</style><h1>화면 위 글자 버튼(ghost) — 고치기 전 · 뒤 (KAN-093)</h1>
<p>칸마다 위가 고치기 전, 아래가 고친 뒤입니다. 왼쪽 칩은 쉴 때(화면 바탕 위 글자), 오른쪽 칩은 마우스를 올렸을 때(subtle 위 글자)이고, 숫자는 화면 바탕 · 카드 바탕 가운데 낮은 쪽의 글자 대비입니다. 빨간 테두리는 4.5 아래. 칩 뒤 바탕은 그 벌의 화면 바탕(background.base)입니다.</p>
<table><tr><th>벌</th>${COLORS.map((c) => `<th>${c}</th>`).join('')}</tr>`;

for (const id of PICK) {
  const after = semanticOf(id);
  const before = beforeOf(id, after);
  const page = after.background.base;
  const tds = COLORS.map((c) =>
    `<td><div class="page" style="background:${esc(page)}">${pair(before, c)}<div style="height:4px"></div>${pair(after, c)}</div></td>`);
  html += `<tr><td class="set">${esc(id)}<div class="lbl">앞 / 뒤</div></td>${tds.join('')}</tr>`;
}
html += '</table></html>\n';
writeFileSync(join(HERE, 'before-after.html'), html);

const browser = await chromium.launch();
const pageH = await browser.newPage({ viewport: { width: 1300, height: 900 }, deviceScaleFactor: 1 });
await pageH.goto('file://' + join(HERE, 'before-after.html'));
await pageH.screenshot({ path: join(HERE, 'before-after.png'), fullPage: true });
await browser.close();
console.log('before-after.html · before-after.png');
