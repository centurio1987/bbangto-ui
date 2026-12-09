/**
 * KAN-092 S4 — solid 버튼 글자 대비를 4.5 이상으로 올리는 새 토큰 값을 계산한다. 한 번 쓰고 마는 스크립트다(패키지에 넣지 않는다).
 *
 * 실행(저장소 루트에서):
 *   cd packages/style-guide-catalog && node_modules/.bin/tsx --conditions=bbangto-source ../../KANBAN/docs/solid-fill-contrast/compute.mts
 *     → 같은 폴더에 values.json(232벌의 전후 값)과 table.md(사람이 읽는 표)를 쓴다.
 *     표는 고치기 전 소스에서 만든다 — 다시 만들려면 `git switch --detach kan/KAN-092-NMGTAK/S3` 처럼 S4 전 커밋에서 돌린다
 *     (S6 뒤에는 DEFAULT_STATUS 가 두 벌로 나뉘어 이 스크립트가 옛 기본값을 못 읽는다).
 *   … compute.mts --check [--only=core:,foundations:]
 *     → 지금 소스 값이 values.json 의 「뒤」 값과 같은지, 232벌 모두 4.5 이상인지 본다. 다르면 종료코드 1. 언제든 돌릴 수 있다.
 *
 * 원칙(카드 「정할 것」 2, 2026-12-09 승인):
 * - 걸린 칸(쉴 때나 마우스 올림이 4.5 아래)만 고친다. 통과하는 칸은 그대로 둔다.
 * - primary 는 바탕(브랜드 색)을 그대로 둔다. 쉴 때가 걸리면 글자를 그 테마의 기본 글자색 · 반전 글자색 가운데 바탕과
 *   대비가 큰 쪽으로 바꾸고, 둘 다 4.5 가 안 되면 검정 · 흰색 가운데 큰 쪽으로 바꾼다. 같은 글자가 마우스 올림 바탕에서
 *   4.5 가 안 되면 마우스 올림 바탕을 글자에서 먼 쪽(어두운 글자면 흰색 쪽, 밝은 글자면 검정 쪽)으로 2% 씩 섞어 옮긴다.
 * - 상태색(success · warning · error)은 글자를 그 테마의 반전 글자색으로 두고, 바탕과 마우스 올림 바탕이 4.5 가 안 되면
 *   같은 방식으로 글자에서 먼 쪽으로 옮긴다.
 * - 스타일 가이드는 상태색 기본값 하나(`_foundation.ts` DEFAULT_STATUS)를 153개 색 스킴이 함께 쓴다. 기본값에서 걸린 색
 *   (success · warning)은 기본값을 두 벌로 나눈다 — 반전 글자가 밝은 색 스킴용과 어두운 색 스킴용. 각 벌은 그 쪽 색 스킴
 *   모두의 반전 글자와 4.5 이상이 될 때까지 같은 방식으로 옮긴다(카드 「만약」 3번째 줄). 상태색을 파일에서 덮어쓴 색 스킴은
 *   칸마다 위 원칙을 따른다. 반전 글자가 검정 · 흰색에서 1.5 넘게 떨어진 색 스킴(색 있는 반전 글자)은 기본값을 정할 때 빼고
 *   그 파일에서 덮어쓴다 — 한 곳 때문에 같은 쪽 색 스킴 전부의 기본값이 지나치게 옮겨지지 않게 한다(OUTLIER_FROM_INK).
 * - 마우스 올림 바탕을 옮기면 바탕과 붙지 않게 한다 — 고치기 전 바탕과 마우스 올림 바탕 사이 대비(1.2 까지)가 고친 뒤에도
 *   남도록, 모자라면 마우스 올림 바탕을 글자에서 더 먼 쪽으로 2% 씩 더 옮긴다(HOVER_STEP_MAX). 둘 다 4.5 를 막 넘는 곳까지만
 *   옮기면 309칸에서 두 색의 대비가 1.05 아래로 붙어 마우스를 올려도 바탕이 바뀌는 것이 안 보였다(S4 에서 찾음).
 * - neutral 은 토큰을 고치지 않는다(글자색 짝, 232벌 모두 통과 — 이 스크립트가 다시 확인한다).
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
const { parseColor, contrastRatio, extractColors, solidFillContrast, SOLID_FILL_CONTRAST_MIN: MIN } = tokens;

type Hex = string;
type Status = 'error' | 'success' | 'warning';
type Color = 'primary' | Status;
const COLORS: Color[] = ['primary', 'error', 'success', 'warning'];
const STATUS: Status[] = ['error', 'success', 'warning'];
type Cell = { base: Hex; hover: Hex; foreground: Hex };
type Semantic = Record<string, Record<string, string>>;

interface SetEntry {
  id: string; // core:light · foundations:acid-mint · sg:<guide>/<preset>
  kind: 'core' | 'foundations' | 'sg';
  semantic: Semantic;
  /** sg 만: 그 색이 파일에서 덮어쓴 값인가(아니면 DEFAULT_STATUS). */
  overridden?: Partial<Record<Status, boolean>>;
}

// ── 색 계산 ─────────────────────────────────────────────────────────────────────
const toHex = (c: { r: number; g: number; b: number }) =>
  '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
const ratio = (a: string, b: string): number => contrastRatio(a, b) ?? 0;
/** 어두운 글자인가 — 검정보다 흰색과 대비가 크면 어둡다. */
const isDark = (c: string) => ratio(c, '#FFFFFF') > ratio(c, '#000000');
/** c 를 target(흰색 · 검정) 쪽으로 t 만큼 섞는다. */
function mix(c: string, target: string, t: number): Hex {
  const a = parseColor(c)!;
  const b = parseColor(target)!;
  return toHex({ r: a.r * (1 - t) + b.r * t, g: a.g * (1 - t) + b.g * t, b: a.b * (1 - t) + b.b * t });
}
/** bg 를 모든 글자(texts)에서 먼 쪽으로 2% 씩 옮겨 모두 4.5 이상이 되는 첫 값. 이미 되면 그대로. */
function moveAway(bg: string, texts: readonly string[]): Hex | string {
  if (texts.every((t) => ratio(t, bg) + 1e-9 >= MIN)) return bg;
  const target = isDark(texts[0]) ? '#FFFFFF' : '#000000';
  if (!texts.every((t) => isDark(t) === isDark(texts[0]))) throw new Error(`글자 밝기가 섞였습니다: ${texts.join(' ')}`);
  for (let k = 1; k <= 50; k++) {
    const v = mix(bg, target, k / 50);
    if (texts.every((t) => ratio(t, v) + 1e-9 >= MIN)) return v;
  }
  throw new Error(`${bg} 를 ${target} 쪽으로 끝까지 옮겨도 4.5 가 안 됩니다: ${texts.join(' ')}`);
}

/** 고친 뒤 바탕과 마우스 올림 바탕 사이에 남길 대비의 상한 — 고치기 전 차이가 이보다 크면 이만큼만 지킨다. */
const HOVER_STEP_MAX = 1.2;
/**
 * 마우스 올림 바탕(hover)이 바탕(base)과 붙지 않게 한다. 고치기 전 두 색의 대비 before(1.05 아래면 원래 같은 색이라 그대로)를
 * HOVER_STEP_MAX 까지 지키도록, 모자라면 hover 를 글자에서 먼 쪽으로 2% 씩 더 옮긴다. 글자에서 멀어지므로 4.5 는 그대로 넘는다.
 */
function keepHoverStep(base: string, hover: string, texts: readonly string[], before: number): Hex | string {
  if (before < 1.05) return hover;
  const want = Math.min(before, HOVER_STEP_MAX);
  if (ratio(base, hover) + 1e-9 >= want && texts.every((t) => ratio(t, hover) >= ratio(t, base))) return hover;
  const target = isDark(texts[0]) ? '#FFFFFF' : '#000000';
  // base 에서 출발해 글자에서 먼 쪽으로 — hover 가 base 보다 글자에서 멀고 want 만큼 떨어진 첫 값.
  for (let k = 1; k <= 50; k++) {
    const v = mix(base, target, k / 50);
    if (ratio(base, v) + 1e-9 >= want) return texts.every((t) => ratio(t, v) + 1e-9 >= MIN) ? v : moveAway(v, texts);
  }
  throw new Error(`${base} 에서 ${target} 쪽으로 ${want} 만큼 떨어진 마우스 올림 바탕을 못 찾았습니다`);
}

// ── 232벌 모으기 ────────────────────────────────────────────────────────────────
function collect(): SetEntry[] {
  const out: SetEntry[] = [];
  for (const [k, f] of [['light', core.lightFoundation], ['dark', core.darkFoundation], ['high-contrast', core.highContrastFoundation]] as const) {
    out.push({ id: `core:${k}`, kind: 'core', semantic: f.semantic });
  }
  for (const [slug, f] of Object.entries(fnd.foundationCatalog) as [string, { semantic: Semantic }][]) {
    out.push({ id: `foundations:${slug}`, kind: 'foundations', semantic: f.semantic });
  }
  for (const sg of sgc.styleGuideCatalog) {
    const ps = sg.foundationPresets?.length ? sg.foundationPresets : [{ key: 'default', foundations: sg.foundations }];
    for (const p of ps) out.push({ id: `sg:${sg.name}/${p.key}`, kind: 'sg', semantic: p.foundations.semantic });
  }
  return out;
}

// ── 기본값 두 벌(스타일 가이드) ───────────────────────────────────────────────────
/** _foundation.ts 의 DEFAULT_STATUS 를 소스에서 읽는다(내보내지 않는 값이라). */
function readDefaultStatus(): Record<Status, Cell> {
  const src = readFileSync(join(PKG, 'style-guide-catalog/src/_foundation.ts'), 'utf8');
  const out = {} as Record<Status, Cell>;
  for (const s of STATUS) {
    const m = src.match(new RegExp(`\\n\\s+${s}: \\{ base: '(#[0-9A-Fa-f]{6})', hover: '(#[0-9A-Fa-f]{6})',[^}]*foreground: '(#[0-9A-Fa-f]{6})' \\}`));
    if (!m) throw new Error(`DEFAULT_STATUS.${s} 를 못 읽었습니다`);
    out[s] = { base: m[1], hover: m[2], foreground: m[3] };
  }
  return out;
}

/** 기본값 두 벌을 정할 때 뺄 색 스킴 — 반전 글자가 같은 쪽 끝(밝으면 흰색, 어두우면 검정)과 이 값보다 멀다. */
const OUTLIER_FROM_INK = 1.5;
const ordinaryInk = (inv: string) => ratio(inv, isDark(inv) ? '#000000' : '#FFFFFF') <= OUTLIER_FROM_INK;

const cellOf = (sem: Semantic, c: Color): Cell => ({ base: sem[c].base, hover: sem[c].hover, foreground: sem[c].foreground });
const passes = (cell: Cell) => ratio(cell.foreground, cell.base) + 1e-9 >= MIN && ratio(cell.foreground, cell.hover) + 1e-9 >= MIN;

function fixPrimary(sem: Semantic, cell: Cell): Cell {
  let fg = cell.foreground;
  if (ratio(fg, cell.base) + 1e-9 < MIN) {
    const inks = [sem.foreground.base, sem.foreground.inverse].sort((a, b) => ratio(b, cell.base) - ratio(a, cell.base));
    fg = ratio(inks[0], cell.base) + 1e-9 >= MIN ? inks[0] : ratio('#000000', cell.base) >= ratio('#FFFFFF', cell.base) ? '#000000' : '#FFFFFF';
  }
  const hover = moveAway(cell.hover, [fg]);
  if (hover === cell.hover) return { base: cell.base, hover, foreground: fg };
  return { base: cell.base, hover: keepHoverStep(cell.base, hover, [fg], ratio(cell.base, cell.hover)), foreground: fg };
}

function fixStatus(sem: Semantic, cell: Cell): Cell {
  const fg = sem.foreground.inverse;
  const base = moveAway(cell.base, [fg]);
  const hover = moveAway(cell.hover, [fg]);
  return { base, hover: keepHoverStep(base, hover, [fg], ratio(cell.base, cell.hover)), foreground: fg };
}

// ── 계산 ────────────────────────────────────────────────────────────────────────
interface Row { color: Color; before: Cell; after: Cell; rest: [number, number]; hover: [number, number] }
interface Result { id: string; kind: SetEntry['kind']; rows: Row[] }

/**
 * 스타일 가이드에서 상태색을 파일에서 덮어썼는지 — 값이 DEFAULT_STATUS 와 다르면 덮어쓴 것으로 본다(덮어쓴 값이 기본값과
 * 같으면 기본값으로 본다 — 결과가 같다).
 */
function markOverrides(sets: SetEntry[], def: Record<Status, Cell>) {
  for (const s of sets) {
    if (s.kind !== 'sg') continue;
    s.overridden = {};
    for (const c of STATUS) {
      const v = cellOf(s.semantic, c);
      s.overridden[c] = !(v.base === def[c].base && v.hover === def[c].hover && v.foreground === def[c].foreground);
    }
  }
}

function compute() {
  const sets = collect();
  const def = readDefaultStatus();
  markOverrides(sets, def);

  // 기본값을 그대로 쓰는 스킴 가운데 한 곳이라도 걸린 상태색만 두 벌로 나눈다.
  const sgDefault = (c: Status) => sets.filter((s) => s.kind === 'sg' && !s.overridden![c]);
  const split: Partial<Record<Status, { onLightText: Cell; onDarkText: Cell }>> = {};
  for (const c of STATUS) {
    const users = sgDefault(c);
    if (users.every((s) => passes(cellOf(s.semantic, c)))) continue;
    const inks = (light: boolean) =>
      users.map((s) => s.semantic.foreground.inverse).filter((t) => isDark(t) !== light && ordinaryInk(t));
    const make = (light: boolean): Cell => {
      const t = [...new Set(inks(light))];
      const base = moveAway(def[c].base, t);
      const hover = keepHoverStep(base, moveAway(def[c].hover, t), t, ratio(def[c].base, def[c].hover));
      return { base, hover, foreground: '(반전 글자색)' };
    };
    split[c] = { onLightText: make(true), onDarkText: make(false) };
  }

  const results: Result[] = [];
  /** 기본값을 나눈 색인데 반전 글자가 색 있는 색 스킴 — S6 에서 그 파일에 바탕 · 마우스 올림 · 글자를 덮어쓴다. */
  const pinned: { id: string; color: Status; after: Cell }[] = [];
  for (const s of sets) {
    const rows: Row[] = [];
    for (const c of COLORS) {
      const before = cellOf(s.semantic, c);
      let after = before;
      const usesSplit = c !== 'primary' && s.kind === 'sg' && !s.overridden![c as Status] && !!split[c as Status];
      if (usesSplit && !ordinaryInk(s.semantic.foreground.inverse)) {
        after = passes(before) ? before : fixStatus(s.semantic, before);
        pinned.push({ id: s.id, color: c as Status, after });
      } else if (!passes(before)) {
        if (c === 'primary') after = fixPrimary(s.semantic, before);
        else if (usesSplit) {
          const inv = s.semantic.foreground.inverse;
          const d = isDark(inv) ? split[c]!.onDarkText : split[c]!.onLightText;
          after = { base: d.base, hover: d.hover, foreground: inv };
        } else after = fixStatus(s.semantic, before);
      } else if (usesSplit) {
        // 기본값을 나눈 색은 통과하던 스킴도 새 기본값을 받는다(같은 makeSemantic 을 지나므로).
        const inv = s.semantic.foreground.inverse;
        const d = isDark(inv) ? split[c]!.onDarkText : split[c]!.onLightText;
        after = { base: d.base, hover: d.hover, foreground: inv };
      }
      rows.push({
        color: c, before, after,
        rest: [ratio(before.foreground, before.base), ratio(after.foreground, after.base)],
        hover: [ratio(before.foreground, before.hover), ratio(after.foreground, after.hover)],
      });
    }
    results.push({ id: s.id, kind: s.kind, rows });
  }

  // neutral 은 고치지 않는다 — 232벌 모두 통과하는지 다시 본다.
  const neutralBelow = sets.flatMap((s) =>
    solidFillContrast(s.semantic).filter((r: { color: string; ratio: number | null }) => r.color === 'neutral' && (r.ratio == null || r.ratio + 1e-9 < MIN)).map(() => s.id),
  );
  return { sets, def, split, results, neutralBelow, pinned };
}

// ── 곁 효과: 그 색을 화면 위 글자로 쓸 때(outline · ghost · link 등) ─────────────
function sideEffects(sets: SetEntry[], results: Result[]) {
  let up = 0, down = 0;
  const downList: string[] = [];
  const upBy = { base: 0, hover: 0 };
  for (const r of results) {
    const s = sets.find((x) => x.id === r.id)!;
    const stops = extractColors(s.semantic.background.base);
    if (stops.length !== 1 || stops[0].a < 1) continue; // 화면 바탕이 단색인 벌만
    const page = s.semantic.background.base;
    for (const row of r.rows) {
      for (const k of ['base', 'hover'] as const) {
        if (row.before[k] === row.after[k]) continue;
        const b = ratio(row.before[k], page), a = ratio(row.after[k], page);
        if (b + 1e-9 >= MIN && a + 1e-9 < MIN) { down++; downList.push(`${r.id} ${row.color}.${k} ${row.before[k]} → ${row.after[k]} (${b.toFixed(2)} → ${a.toFixed(2)})`); }
        if (b + 1e-9 < MIN && a + 1e-9 >= MIN) { up++; upBy[k]++; }
      }
    }
  }
  return { up, upBy, down, downList };
}

// ── 쓰기 · 확인 ──────────────────────────────────────────────────────────────────
const f2 = (n: number) => n.toFixed(2);
const check = process.argv.includes('--check');
const VALUES = join(HERE, 'values.json');

if (!check) {
  const { def, split, results, neutralBelow, sets, pinned } = compute();
  const changed = results.flatMap((r) => r.rows.filter((x) => x.before.base !== x.after.base || x.before.hover !== x.after.hover || x.before.foreground !== x.after.foreground).map((x) => ({ id: r.id, ...x })));
  const flips = changed.filter((x) => x.before.foreground !== x.after.foreground && isDark(x.before.foreground) !== isDark(x.after.foreground)).length;
  const fixedCells = results.flatMap((r) => r.rows.filter((x) => x.rest[0] + 1e-9 < MIN || x.hover[0] + 1e-9 < MIN)).length;
  const stillBelow = results.flatMap((r) => r.rows.filter((x) => x.rest[1] + 1e-9 < MIN || x.hover[1] + 1e-9 < MIN).map((x) => `${r.id} ${x.color}`));
  const side = sideEffects(sets, results);
  const summary = {
    sets: results.length,
    cellsBelowBefore: fixedCells,
    cellsChanged: changed.length,
    foregroundFlipped: flips,
    baseChanged: changed.filter((x) => x.before.base !== x.after.base).length,
    hoverChanged: changed.filter((x) => x.before.hover !== x.after.hover).length,
    stillBelow,
    neutralBelow,
    pinned: pinned.map((p) => `${p.id} ${p.color}`),
    asPageText: side,
  };
  writeFileSync(VALUES, JSON.stringify({ generated: '2026-12-09', min: MIN, defaultStatus: def, split, summary, results }, null, 1) + '\n');

  const L: string[] = [];
  L.push('# solid 버튼 글자 대비 — 새 토큰 값 표 (KAN-092 S4)', '');
  L.push('`compute.mts` 가 만든 표다. 값의 정본은 `values.json` 이고, 이 문서는 그 가운데 바뀐 칸만 사람이 읽게 옮긴다.', '');
  L.push(`- 벌 수: ${summary.sets} (core 기본 셋 3 · foundations 확장 76 · 스타일 가이드 색 스킴 153)`);
  L.push(`- 고치기 전 4.5 아래였던 칸(벌 × primary · 상태색 셋): ${summary.cellsBelowBefore}`);
  L.push(`- 값이 바뀐 칸: ${summary.cellsChanged} — 글자 밝기가 뒤집힌 칸 ${flips} · 바탕이 바뀐 칸 ${summary.baseChanged} · 마우스 올림 바탕이 바뀐 칸 ${summary.hoverChanged}`);
  L.push(`- 고친 뒤 4.5 아래로 남은 칸: ${stillBelow.length} · neutral 이 4.5 아래인 벌: ${neutralBelow.length}`);
  L.push(`- 그 색을 화면 위 글자로 쓸 때(화면 바탕이 단색인 벌): 4.5 이상으로 올라간 값 ${side.up}(바탕 ${side.upBy.base} · 마우스 올림 ${side.upBy.hover}) · 4.5 아래로 내려간 값 ${side.down}`);
  L.push('');
  if (side.downList.length) {
    L.push('## 화면 위 글자로 쓸 때 4.5 아래로 내려간 값', '', '이 카드는 outline · ghost · soft · link · neon 버튼의 글자 대비를 재지 않으므로 고치지 않고 남긴다.', '');
    for (const d of side.downList) L.push(`- ${d}`);
    L.push('');
  }
  L.push('## 스타일 가이드 상태색 기본값', '', '기본값을 그대로 쓰는 색 스킴 가운데 걸린 색만 두 벌로 나눈다. 글자는 그 색 스킴의 반전 글자색이다.', '');
  L.push('| 색 | 지금 기본값(바탕 · 마우스 올림 · 글자) | 반전 글자가 밝은 색 스킴 | 반전 글자가 어두운 색 스킴 |', '|---|---|---|---|');
  for (const c of STATUS) {
    const d = def[c];
    const sp = split[c];
    L.push(`| ${c} | ${d.base} · ${d.hover} · ${d.foreground} | ${sp ? `${sp.onLightText.base} · ${sp.onLightText.hover}` : '그대로'} | ${sp ? `${sp.onDarkText.base} · ${sp.onDarkText.hover}` : '그대로'} |`);
  }
  if (pinned.length) {
    L.push('', `반전 글자가 검정 · 흰색에서 ${OUTLIER_FROM_INK} 넘게 떨어진 색 스킴은 기본값을 정할 때 빼고 그 파일에서 덮어쓴다:`, '');
    for (const p of pinned) L.push(`- ${p.id} ${p.color}: 바탕 ${p.after.base} · 마우스 올림 ${p.after.hover} · 글자 ${p.after.foreground}`);
  }
  L.push('', '## 바뀐 칸', '', '| 벌 | 색 | 바탕 | 마우스 올림 바탕 | 글자 | 쉴 때 대비 | 마우스 올림 대비 |', '|---|---|---|---|---|---|---|');
  const arrow = (a: string, b: string) => (a === b ? a : `${a} → **${b}**`);
  for (const x of changed) {
    L.push(`| ${x.id} | ${x.color} | ${arrow(x.before.base, x.after.base)} | ${arrow(x.before.hover, x.after.hover)} | ${arrow(x.before.foreground, x.after.foreground)} | ${f2(x.rest[0])} → ${f2(x.rest[1])} | ${f2(x.hover[0])} → ${f2(x.hover[1])} |`);
  }
  writeFileSync(join(HERE, 'table.md'), L.join('\n') + '\n');
  console.log(JSON.stringify({ ...summary, asPageText: { up: side.up, upBy: side.upBy, down: side.down } }, null, 1));
  if (stillBelow.length || neutralBelow.length) process.exit(1);
} else {
  const saved = JSON.parse(readFileSync(VALUES, 'utf8'));
  const sets = collect();
  const problems: string[] = [];
  for (const r of saved.results as Result[]) {
    const s = sets.find((x) => x.id === r.id);
    if (!s) { problems.push(`${r.id}: 지금 소스에 없음`); continue; }
    for (const row of r.rows) {
      const now = cellOf(s.semantic, row.color);
      for (const k of ['base', 'hover', 'foreground'] as const) {
        if (now[k].toUpperCase() !== row.after[k].toUpperCase()) problems.push(`${r.id} ${row.color}.${k}: 지금 ${now[k]} · 표 ${row.after[k]}`);
      }
    }
  }
  for (const s of sets) {
    for (const r of solidFillContrast(s.semantic) as { color: string; state: string; ratio: number | null }[]) {
      if (r.ratio == null || r.ratio + 1e-9 < MIN) problems.push(`${s.id} ${r.color} ${r.state}: ${r.ratio == null ? '측정 불가' : f2(r.ratio)}`);
    }
  }
  const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
  const shown = only ? problems.filter((p) => only.split(',').some((k) => p.startsWith(k))) : problems;
  console.log(shown.length ? shown.join('\n') : `표와 같음 · 4.5 이상 (${only ?? '232벌 전부'})`);
  if (shown.length) process.exit(1);
}
