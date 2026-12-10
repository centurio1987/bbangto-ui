/**
 * KAN-093 S4 — 화면 위 글자 버튼(outline · ghost · link · neon)의 글자 대비를 4.5 이상으로 올리는 새 토큰 값을 계산한다.
 * 한 번 쓰고 마는 스크립트다(패키지에 넣지 않는다).
 *
 * 실행(저장소 루트에서):
 *   cd packages/style-guide-catalog && node_modules/.bin/tsx --conditions=bbangto-source ../../KANBAN/docs/page-text-contrast/compute.mts
 *     → 같은 폴더에 values.json(232벌의 전후 값)과 table.md(사람이 읽는 표)를 쓴다.
 *     표는 고치기 전 소스에서 만든다 — 다시 만들려면 `git switch --detach kan/KAN-093-1WZ126/S3` 처럼 S4 전 커밋에서 돌린다
 *     (S6 뒤에는 상태색 subtle 기본값이 두 벌로 나뉘어 옛 기본값을 못 읽는다).
 *   … compute.mts --check [--only=core:,foundations:]
 *     → 지금 소스 값이 values.json 의 「뒤」 값과 같은지, 그 벌들이 모두 4.5 이상인지 본다. 다르면 종료코드 1. 언제든 돌릴 수 있다.
 *
 * 원칙(카드 「정할 것」 1 · 2 · 3, 2026-12-09 승인):
 * - 잴 짝은 tokens 의 `pageTextContrast` 그대로다 — 글자가 화면 바탕 · 카드 바탕(정할 것 3) 위에서, outline · ghost 는 마우스를
 *   올렸을 때 그 위에 깔리는 subtle 위에서도 4.5 이상이어야 한다. neutral 은 기본 글자색이라 토큰을 고치지 않는다(이 스크립트가
 *   232벌 모두 통과하는지 다시 확인한다).
 * - 화면이 어두운가: 화면 바탕과 카드 바탕 색(그라디언트면 스톱마다)의 평균 상대휘도가 0.18 이하면 어둡다.
 * - subtle(정할 것 2): 스타일 가이드 색 스킴에서 subtle 이 화면과 반대쪽(어두운 화면에 밝은 subtle, 밝은 화면에 어두운 subtle)이면 고친다. 상태색 기본값을
 *   그대로 쓰는 칸은 어두운 화면용 기본값(DARK_PAGE_SUBTLE)으로, 파일에서 정한 칸은 그 화면 바탕에 그 색 base 를 15% 섞은 색으로.
 *   그 값이 화면 바탕이나 카드 바탕과 GAP_MIN 보다 가까우면 화면에서 먼 쪽(어두운 화면이면 흰색)으로 2% 씩 옮긴 값을 그 파일에서
 *   덮어쓴다.
 *   core 기본 셋과 foundations 확장은 subtle 을 고치지 않는다(반대쪽인 칸이 없다 — 이 스크립트가 다시 확인한다).
 *   다만 core dark 의 상태색(error · success · warning) subtle 은 그 화면 바탕에 base 를 CORE_DARK_MIX(30%) 섞은 색으로 바꾼다
 *   (검토 1, 2026-12-10 고름) — 반대쪽은 아니지만 중간 밝기(error #A84B4B · warning #8A6313)라, 그 위에서 4.5 를 넘기려면
 *   글자가 거의 흰색(error 74% · warning 62%)이 됐다.
 * - text(정할 것 1): base 가 모든 짝에서 통과하면 넣지 않는다. 걸리면 base 를 화면에서 먼 쪽(밝은 화면이면 검정, 어두운 화면이면
 *   흰색)으로 2% 씩 섞어, 16진수로 반올림한 값이 모든 짝에서 4.5 를 넘는 첫 자리에서 멈춘다.
 * - 스타일 가이드의 상태색(error · success · warning)이 base 와 subtle 을 기본값 그대로 쓰는 칸은 text 도 기본값 하나로 둔다 —
 *   (화면 밝기 · 상태색 벌)마다 그 쪽 색 스킴이 칸마다 맞춘 값의 가운데 값이다. 가운데 값보다 더 옮겨야 하는 색 스킴은
 *   기본값에서 빼고 그 파일에서 text 를 덮어쓴다(OUTLIER_EXTRA 0) — 몇 곳 때문에 같은 쪽 색 스킴 전부의 글자가 더 짙어지지 않게
 *   한다. 가운데 값이 0% 이면 기본값을 두지 않는다(base 그대로). 그 밖의 칸(primary, 상태색을 파일에서 덮어쓴 칸)은 칸마다 값을 둔다.
 *   처음에는 OUTLIER_EXTRA 를 0.12 로 두어 가운데 값보다 12% 넘게 더 옮기는 곳만 뺐는데, 어두운 화면 error 는 62곳 가운데 60곳이
 *   38% 면 되는데도 48% · 50% 인 두 곳 때문에 모두 50% 를 받았다. 검토 근거를 만들다 찾아 0 으로 고쳤다(review-figs.mts 1).
 */
import { writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const PKG = join(HERE, '../../../packages');
const tokens = await import(join(PKG, 'tokens/src/index.ts'));
const core = await import(join(PKG, 'core/src/foundations/index.ts'));
const fnd = await import(join(PKG, 'foundations/src/index.ts'));
const sgc = await import(join(PKG, 'style-guide-catalog/src/index.ts'));
const { parseColor, extractColors, surfaceColors, relativeLuminance, compositeOver, contrastRatio, pageTextContrast } = tokens;
const MIN: number = tokens.PAGE_TEXT_CONTRAST_MIN;

type RGBA = { r: number; g: number; b: number; a: number };
type Sem = Record<string, Record<string, string | undefined>>;
type Color = 'primary' | 'error' | 'success' | 'warning';
const COLORS: Color[] = ['primary', 'error', 'success', 'warning'];
const STATUS: Color[] = ['error', 'success', 'warning'];

/** 고치기 전 스타일 가이드 상태색 기본값(`packages/style-guide-catalog/src/_foundation.ts`, KAN-092 뒤). */
const SG_DEFAULT = {
  error: { base: '#D92D20', subtle: '#FEE4E2' },
  success: { lightText: '#067946', darkText: '#209F66', subtle: '#DCFAE6' },
  warning: { lightText: '#AC5102', darkText: '#DD6B08', subtle: '#FEF0C7' },
} as const;

/** 어두운 화면용 상태색 subtle 기본값 — 그 상태색 base 를 짙은 무채색(#1E1E1E)에 30% 섞은 색이다. */
const DARK_BASE = '#1E1E1E';
const DARK_MIX = 0.3;
/**
 * 바꾼 subtle 이 화면 바탕 · 카드 바탕과 떨어져야 하는 대비. ghost 버튼은 테두리가 없어 마우스를 올렸을 때 바탕만 바뀌므로,
 * 바탕과 같은 밝기면 마우스 올림이 안 보인다. 1.05 는 밝은 화면의 지금 subtle 이 화면 · 카드 바탕과 갖는 대비의 아래 25% 값이다
 * (232벌 638칸, 가운데값 1.07 — S4 에서 잼).
 */
const GAP_MIN = 1.05;
/** core dark 상태색 subtle — 화면 바탕에 base 를 섞는 몫(검토 1). */
const CORE_DARK_MIX = 0.3;
const CORE_DARK_WHY = 'core dark 화면 바탕에 base 30%(검토 1)';
const OUTLIER_EXTRA = 0;
const DARK_LUM = 0.18;

const check = process.argv.includes('--check');
const only = (process.argv.find((a) => a.startsWith('--only=')) ?? '').slice('--only='.length).split(',').filter(Boolean);

const mix = (a: RGBA, b: RGBA, t: number): RGBA => ({
  r: a.r + (b.r - a.r) * t, g: a.g + (b.g - a.g) * t, b: a.b + (b.b - a.b) * t, a: 1,
});
const hex = (c: RGBA) =>
  '#' + [c.r, c.g, c.b].map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const P = (s: string) => parseColor(s) as RGBA;
const WHITE = P('#FFFFFF');
const BLACK = P('#000000');

const DARK_PAGE_SUBTLE: Record<'error' | 'success' | 'warning', string> = {
  error: hex(mix(P(DARK_BASE), P(SG_DEFAULT.error.base), DARK_MIX)),
  success: hex(mix(P(DARK_BASE), P(SG_DEFAULT.success.darkText), DARK_MIX)),
  warning: hex(mix(P(DARK_BASE), P(SG_DEFAULT.warning.darkText), DARK_MIX)),
};

// ── 잴 벌 232 ──────────────────────────────────────────────────────────────────────
interface SetIn { id: string; sem: Sem; sg: boolean }
const sets: SetIn[] = [
  { id: 'core:light', sem: core.lightFoundation.semantic, sg: false },
  { id: 'core:dark', sem: core.darkFoundation.semantic, sg: false },
  { id: 'core:high-contrast', sem: core.highContrastFoundation.semantic, sg: false },
];
for (const [slug, f] of Object.entries(fnd.foundationCatalog) as [string, { semantic: Sem }][]) sets.push({ id: `foundations:${slug}`, sem: f.semantic, sg: false });
for (const sg of sgc.styleGuideCatalog) {
  const presets = sg.foundationPresets?.length ? sg.foundationPresets : [{ key: 'default', foundations: sg.foundations }];
  for (const p of presets) sets.push({ id: `sg:${sg.name}/${p.key}`, sem: p.foundations.semantic, sg: true });
}

const grounds = (sem: Sem): RGBA[] => {
  const s = surfaceColors({ base: sem.background.base ?? '', elevated: sem.background.elevated ?? '' });
  return [...s.base, ...s.elevated];
};
const isDark = (g: RGBA[]) => g.reduce((s, x) => s + relativeLuminance(x), 0) / g.length <= DARK_LUM;
const gapFrom = (layer: string, surface: RGBA[]) =>
  Math.min(...surface.flatMap((x) => extractColors(layer).map((h: RGBA) => contrastRatio(h.a >= 1 ? h : compositeOver(h, x), x) ?? 0)));
/** subtle 을 화면에서 먼 쪽으로 2% 씩 옮겨 화면 바탕 · 카드 바탕 모두와 GAP_MIN 이상 떨어지는 첫 값. */
function separate(start: string, sem: Sem, dark: boolean): string {
  const s = surfaceColors({ base: sem.background.base ?? '', elevated: sem.background.elevated ?? '' });
  const x0 = P(start);
  for (let i = 0; i <= 50; i++) {
    const h = i === 0 ? start : hex(mix(x0, dark ? WHITE : BLACK, i * 0.02));
    if (Math.min(gapFrom(h, s.base), gapFrom(h, s.elevated)) + 1e-9 >= GAP_MIN) return h;
  }
  throw new Error(`subtle 을 바탕과 떼지 못함 — ${start}`);
}
const layerOver = (layer: string, g: RGBA[]): RGBA[] =>
  extractColors(layer).flatMap((h: RGBA) => (h.a >= 1 ? [h] : g.map((x) => compositeOver(h, x))));
const worst = (fg: RGBA, bgs: RGBA[]) => Math.min(...bgs.map((b) => contrastRatio(fg, b) ?? 0));

/** base 를 먼 쪽으로 2% 씩 옮겨 need 모두와 MIN 이상이 되는 첫 값. base 가 통과하면 t=0. 못 맞추면 null. */
function solve(base: string, need: RGBA[], dark: boolean): { t: number; hex: string } | null {
  const x0 = P(base);
  const toward = dark ? WHITE : BLACK;
  for (let i = 0; i <= 50; i++) {
    const t = i * 0.02;
    const h = i === 0 ? base : hex(mix(x0, toward, t));
    if (worst(P(h), need) + 1e-9 >= MIN) return { t, hex: h };
  }
  return null;
}

// ── 계산 ───────────────────────────────────────────────────────────────────────────
interface Cell { color: Color; key: 'text' | 'subtle'; before: string | null; after: string; why: string; base: string }
interface Result { id: string; dark: boolean; cells: Cell[]; defaultText: Partial<Record<Color, string>> }

/** 스타일 가이드 상태색이 기본값 그대로인가 — 그렇다면 어느 벌인지(error 는 하나, success · warning 은 반전 글자 밝기로 둘). */
function sgDefaultGroup(sem: Sem, c: Color): string | null {
  if (c === 'primary') return null;
  const v = sem[c];
  if (c === 'error') return v.base === SG_DEFAULT.error.base && v.subtle === SG_DEFAULT.error.subtle ? 'error' : null;
  const d = SG_DEFAULT[c];
  if (v.subtle !== d.subtle) return null;
  if (v.base === d.lightText) return `${c}:lightText`;
  if (v.base === d.darkText) return `${c}:darkText`;
  return null;
}

const plans = sets
  .filter((s) => !only.length || only.some((o) => s.id.startsWith(o)))
  .map((s) => {
    const g = grounds(s.sem);
    const dark = isDark(g);
    const subtle: Partial<Record<Color, { after: string; why: string }>> = {};
    for (const c of COLORS) {
      const cur = s.sem[c].subtle ?? '';
      const over = layerOver(cur, g);
      const subDark = over.length > 0 && isDark(over);
      if (s.id === 'core:dark' && (STATUS as string[]).includes(c)) {
        subtle[c] = { after: hex(mix(g[0], P(s.sem[c].base ?? ''), CORE_DARK_MIX)), why: CORE_DARK_WHY };
        continue;
      }
      if (!s.sg || subDark === dark) continue;
      const grp = sgDefaultGroup(s.sem, c);
      const start = grp && dark ? DARK_PAGE_SUBTLE[c as 'error'] : hex(mix(g[0], P(s.sem[c].base ?? ''), 0.15));
      const after = separate(start, s.sem, dark);
      const why = grp && dark ? (after === start ? '어두운 화면용 기본값' : '기본값을 바탕에서 뗌') : '그 화면 바탕에 base 15%';
      subtle[c] = { after, why };
    }
    const text: Partial<Record<Color, { t: number; hex: string } | null>> = {};
    for (const c of COLORS) {
      const sub = subtle[c]?.after ?? s.sem[c].subtle ?? '';
      text[c] = solve(s.sem[c].base ?? '', [...g, ...layerOver(sub, g)], dark);
    }
    return { s, g, dark, subtle, text };
  });

// 스타일 가이드 상태색 기본값 text — (화면 밝기 · 벌)마다 칸마다 맞춘 값의 가운데 값. 더 옮겨야 하는 칸은 파일에서 덮어쓴다.
type GroupKey = string;
const groupT = new Map<GroupKey, { t: number; members: { id: string; t: number }[] }>();
for (const p of plans) {
  if (!p.s.sg) continue;
  for (const c of STATUS) {
    const grp = sgDefaultGroup(p.s.sem, c);
    const sol = p.text[c];
    if (!grp || !sol || p.subtle[c]?.why === '기본값을 바탕에서 뗌') continue;
    const k = `${p.dark ? 'dark' : 'light'}|${grp}`;
    const e = groupT.get(k) ?? { t: 0, members: [] };
    e.members.push({ id: p.s.id, t: sol.t });
    groupT.set(k, e);
  }
}
const outliers = new Set<string>();
for (const [k, e] of groupT) {
  const ts = e.members.map((m) => m.t).sort((a, b) => a - b);
  // 가운데 값보다 OUTLIER_EXTRA 넘게 더 옮기는 칸은 빼고, 남은 칸 가운데 가장 많이 옮긴 값(OUTLIER_EXTRA 0 이면 가운데 값)을 기본값으로.
  const median = ts[Math.floor(ts.length / 2)];
  for (const m of e.members) if (m.t > median + OUTLIER_EXTRA + 1e-9) outliers.add(`${m.id}|${k}`);
  e.t = Math.max(...e.members.filter((m) => !outliers.has(`${m.id}|${k}`)).map((m) => m.t));
}
const groupHex = (k: GroupKey, dark: boolean) => {
  const [, grp] = k.split('|');
  const [c, which] = grp.split(':') as [Color, string | undefined];
  const base = c === 'error' ? SG_DEFAULT.error.base : which === 'lightText' ? SG_DEFAULT[c as 'success'].lightText : SG_DEFAULT[c as 'success'].darkText;
  const t = groupT.get(k)!.t;
  return t === 0 ? null : hex(mix(P(base), dark ? WHITE : BLACK, t));
};

const results: Result[] = plans.map((p) => {
  const cells: Cell[] = [];
  const defaultText: Partial<Record<Color, string>> = {};
  for (const c of COLORS) {
    const sub = p.subtle[c];
    const base = p.s.sem[c].base ?? '';
    if (sub) cells.push({ color: c, key: 'subtle', before: p.s.sem[c].subtle ?? null, after: sub.after, why: sub.why, base });
    const sol = p.text[c];
    if (!sol) throw new Error(`${p.s.id} ${c}: text 를 못 맞춤`);
    const grp = p.s.sg ? sgDefaultGroup(p.s.sem, c) : null;
    const k = grp ? `${p.dark ? 'dark' : 'light'}|${grp}` : null;
    const ownSubtle = sub?.why === '기본값을 바탕에서 뗌';
    if (k && !ownSubtle && !outliers.has(`${p.s.id}|${k}`)) {
      const h = groupHex(k, p.dark);
      if (h) defaultText[c] = h;
      continue;
    }
    if (sol.t > 0) cells.push({ color: c, key: 'text', before: p.s.sem[c].text ?? null, after: sol.hex, why: k ? '기본값에서 뺀 칸' : '칸마다', base });
    else if (k) cells.push({ color: c, key: 'text', before: null, after: base, why: '기본값에서 뺀 칸 — base 그대로', base });
  }
  return { id: p.s.id, dark: p.dark, cells, defaultText };
});

// ── 고친 값으로 다시 잰다 ───────────────────────────────────────────────────────────
function applied(sem: Sem, r: Result): Sem {
  const out: Sem = { ...sem };
  for (const c of COLORS) out[c] = { ...sem[c] };
  for (const c of Object.keys(r.defaultText) as Color[]) out[c].text = r.defaultText[c];
  for (const cell of r.cells) out[cell.color][cell.key] = cell.after;
  return out;
}
const failures: string[] = [];
const hoverGap: number[] = [];
for (const r of results) {
  const sem = applied(sets.find((s) => s.id === r.id)!.sem, r);
  for (const row of pageTextContrast(sem)) {
    if (row.ratio == null || row.ratio + 1e-6 < MIN) failures.push(`${r.id} ${row.variant} ${row.color} ${row.state} ${row.surface} ${row.ratio}`);
  }
  for (const cell of r.cells) if (cell.key === 'subtle') {
    const g = grounds(sem);
    hoverGap.push(Math.min(...g.map((x) => contrastRatio(P(cell.after), x) ?? 0)));
  }
}

// ── --check: 지금 소스가 values.json 의 「뒤」 값과 같은가 ───────────────────────────
if (check) {
  const saved = JSON.parse(readFileSync(join(HERE, 'values.json'), 'utf8')) as { results: { id: string; after: Record<Color, { text: string | null; subtle: string }> }[] };
  const diffs: string[] = [];
  for (const sv of saved.results) {
    if (only.length && !only.some((o) => sv.id.startsWith(o))) continue;
    const cur = sets.find((s) => s.id === sv.id);
    if (!cur) { diffs.push(`${sv.id}: 없음`); continue; }
    for (const c of COLORS) {
      const t = (cur.sem[c].text ?? null) as string | null;
      const effective = t ?? cur.sem[c].base ?? null;
      const want = sv.after[c].text ?? cur.sem[c].base ?? null;
      if ((effective ?? '').toUpperCase() !== (want ?? '').toUpperCase()) diffs.push(`${sv.id} ${c}.text ${effective} ≠ ${want}`);
      if ((cur.sem[c].subtle ?? '').toUpperCase() !== sv.after[c].subtle.toUpperCase()) diffs.push(`${sv.id} ${c}.subtle ${cur.sem[c].subtle} ≠ ${sv.after[c].subtle}`);
    }
    for (const row of pageTextContrast(cur.sem)) {
      if (row.ratio == null || row.ratio + 1e-6 < MIN) diffs.push(`${sv.id} ${row.variant} ${row.color} ${row.state} ${row.surface} — ${row.ratio}`);
    }
  }
  console.log(diffs.length ? diffs.join('\n') : `같음 — ${saved.results.filter((s) => !only.length || only.some((o) => s.id.startsWith(o))).length}벌`);
  process.exit(diffs.length ? 1 : 0);
}

// ── 쓰기 ───────────────────────────────────────────────────────────────────────────
const before = sets.map((s) => ({ id: s.id, rows: pageTextContrast(s.sem) }));
const belowBefore = before.reduce((n, s) => n + s.rows.filter((r: { ratio: number | null }) => r.ratio == null || r.ratio + 1e-6 < MIN).length, 0);
const values = {
  card: 'KAN-093-1WZ126',
  rule: { min: MIN, darkLum: DARK_LUM, step: 0.02, outlierExtra: OUTLIER_EXTRA, darkPageSubtle: DARK_PAGE_SUBTLE, coreDarkMix: CORE_DARK_MIX },
  sgDefaultText: Object.fromEntries([...groupT].map(([k, e]) => [k, { t: Math.round(e.t * 100) / 100, hex: groupHex(k, k.startsWith('dark')), members: e.members.length }])),
  results: results.map((r) => {
    const sem = applied(sets.find((s) => s.id === r.id)!.sem, r);
    return {
      id: r.id,
      dark: r.dark,
      cells: r.cells,
      defaultText: r.defaultText,
      after: Object.fromEntries(COLORS.map((c) => [c, { text: (sem[c].text ?? null) as string | null, subtle: sem[c].subtle as string }])),
    };
  }),
};
writeFileSync(join(HERE, 'values.json'), JSON.stringify(values, null, 1) + '\n');

const count = (f: (c: Cell) => boolean) => results.reduce((n, r) => n + r.cells.filter(f).length, 0);
const defaultCount = results.reduce((n, r) => n + Object.keys(r.defaultText).length, 0);
const lines: string[] = [];
lines.push('# 화면 위 글자 대비 — 새 토큰 값 표 (KAN-093 S4)', '');
lines.push('`compute.mts` 가 만든 표다. 값의 정본은 `values.json` 이고, 이 문서는 그 가운데 바뀐 칸만 사람이 읽게 옮긴다.', '');
lines.push(`- 벌 수: ${results.length} (core 기본 셋 3 · foundations 확장 76 · 스타일 가이드 색 스킴 ${results.length - 79})`);
lines.push(`- 고치기 전 4.5 아래였던 줄(버튼 종류 × 색 × 상태 × 바탕): ${belowBefore}`);
lines.push(`- 칸마다 둔 text: ${count((c) => c.key === 'text')} (primary ${count((c) => c.key === 'text' && c.color === 'primary')} · error ${count((c) => c.key === 'text' && c.color === 'error')} · success ${count((c) => c.key === 'text' && c.color === 'success')} · warning ${count((c) => c.key === 'text' && c.color === 'warning')})`);
lines.push(`- 스타일 가이드 상태색 text 기본값을 받는 칸: ${defaultCount} · 기본값에서 빼고 파일에서 덮어쓰는 칸: ${count((c) => c.why === '기본값에서 뺀 칸')}`);
lines.push(`- subtle 을 바꾼 칸: ${count((c) => c.key === 'subtle')} (기본값 ${count((c) => c.why === '어두운 화면용 기본값')} · 기본값을 바탕에서 떼어 파일에서 덮어씀 ${count((c) => c.why === '기본값을 바탕에서 뗌')} · 파일 ${count((c) => c.why === '그 화면 바탕에 base 15%')} · core dark ${count((c) => c.why === CORE_DARK_WHY)}) · 바뀐 subtle 과 화면 바탕 사이 최저 대비 ${hoverGap.length ? Math.min(...hoverGap).toFixed(2) : '-'}`);
lines.push(`- 고친 뒤 4.5 아래로 남은 줄: ${failures.length}`, '');
lines.push('## 스타일 가이드 상태색 기본값', '');
lines.push('| 화면 · 벌 | base | text 기본값 | 옮긴 정도 | 색 스킴 수 |', '|---|---|---|---|---|');
for (const [k, e] of [...groupT].sort()) {
  const [side, grp] = k.split('|');
  const [c, which] = grp.split(':') as [Color, string | undefined];
  const base = c === 'error' ? SG_DEFAULT.error.base : which === 'lightText' ? SG_DEFAULT[c as 'success'].lightText : SG_DEFAULT[c as 'success'].darkText;
  lines.push(`| ${side === 'dark' ? '어두운' : '밝은'} 화면 · ${grp} | ${base} | ${groupHex(k, side === 'dark') ?? '없음(base 통과)'} | ${Math.round(e.t * 100)}% | ${e.members.length} |`);
}
lines.push('', `어두운 화면용 subtle 기본값: error ${DARK_PAGE_SUBTLE.error} · success ${DARK_PAGE_SUBTLE.success} · warning ${DARK_PAGE_SUBTLE.warning} (base 를 ${DARK_BASE} 에 ${DARK_MIX * 100}% 섞음).`, '');
lines.push('## 벌마다 바뀐 칸', '', '| 벌 | 색 | 키 | 앞 | 뒤 | 까닭 |', '|---|---|---|---|---|---|');
for (const r of results) for (const c of r.cells) lines.push(`| ${r.id} | ${c.color} | ${c.key} | ${c.before ?? '(없음 — base ' + (sets.find((s) => s.id === r.id)!.sem[c.color].base) + ')'} | ${c.after} | ${c.why} |`);
writeFileSync(join(HERE, 'table.md'), lines.join('\n') + '\n');

console.log(lines.slice(2, 10).join('\n'));
if (failures.length) { console.log(failures.slice(0, 20).join('\n')); process.exit(1); }
