/**
 * KAN-092 검토 근거 — solid 밖에 남은 글자 대비를 센다. 재기만 하고 아무것도 고치지 않는다.
 *
 *   cd packages/style-guide-catalog && node_modules/.bin/tsx --conditions=bbangto-source ../../KANBAN/docs/solid-fill-contrast/outline-probe.mts
 *
 * Button 의 outline · ghost · link 는 그 색의 바탕 토큰(base)을 쉴 때 글자로, 마우스 올림 바탕 토큰(hover)을 마우스를 올렸을 때
 * 글자로 화면 위에 쓴다(packages/core/src/components/Button.tsx:62-93). 화면 바탕(background.base)이 단색인 벌에서
 * 네 색(primary · error · success · warning)의 base · hover 를 화면 바탕 위 글자로 재 4.5 아래 칸을 센다.
 * 같은 기준으로 values.json 의 고치기 전 값과도 견줘, 이번 변경으로 내려간 칸과 고치기 전부터 아래였던 칸을 나눈다.
 * 아울러 상태색 바탕이 바뀐 칸 가운데 새 글자로는 옛 바탕도 4.5 를 넘던 칸(기본값을 같이 써서 함께 옮긴 칸)을 센다.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '../../..');
const tk = await import(join(ROOT, 'packages/tokens/src/index.ts'));
const core = await import(join(ROOT, 'packages/core/src/foundations/index.ts'));
const fnd = await import(join(ROOT, 'packages/foundations/src/index.ts'));
const sgc = await import(join(ROOT, 'packages/style-guide-catalog/src/index.ts'));
const v = JSON.parse(readFileSync(join(HERE, 'values.json'), 'utf8'));
const MIN = tk.SOLID_FILL_CONTRAST_MIN;

type Sem = Record<string, Record<string, string>>;
const sets: [string, Sem][] = [
  ['core:light', core.lightFoundation.semantic], ['core:dark', core.darkFoundation.semantic], ['core:high-contrast', core.highContrastFoundation.semantic],
];
for (const [s, f] of Object.entries(fnd.foundationCatalog) as [string, { semantic: Sem }][]) sets.push([`foundations:${s}`, f.semantic]);
for (const sg of sgc.styleGuideCatalog) {
  for (const p of sg.foundationPresets?.length ? sg.foundationPresets : [{ key: 'default', foundations: sg.foundations }]) sets.push([`sg:${sg.name}/${p.key}`, p.foundations.semantic]);
}
const before = (id: string, c: string, k: string): string => {
  const row = v.results.find((r: { id: string }) => r.id === id)?.rows.find((x: { color: string }) => x.color === c);
  return row ? row.before[k] : '';
};
let single = 0, setsBad = 0, cells = 0, bad = 0, wentDown = 0;
const byCell: Record<string, number> = {};
for (const [id, sem] of sets) {
  const pg = tk.extractColors(sem.background.base);
  if (pg.length !== 1 || pg[0].a < 1) continue;
  single++;
  let any = false;
  for (const c of ['primary', 'error', 'success', 'warning']) {
    for (const k of ['base', 'hover']) {
      cells++;
      const r = tk.contrastRatio(sem[c][k], sem.background.base) ?? 0;
      if (r + 1e-9 >= MIN) continue;
      bad++; any = true;
      byCell[`${c}.${k}`] = (byCell[`${c}.${k}`] ?? 0) + 1;
      const was = tk.contrastRatio(before(id, c, k === 'base' ? 'base' : 'hover') || sem[c][k], sem.background.base) ?? 0;
      if (was + 1e-9 >= MIN) wentDown++;
    }
  }
  if (any) setsBad++;
}
console.log(`화면 위 글자: 화면 바탕이 단색인 ${single}벌 가운데 ${setsBad}벌에 4.5 아래 칸이 있다 — ${cells}칸 중 ${bad}칸(이번에 내려간 칸 ${wentDown}, 고치기 전부터 아래 ${bad - wentDown}).`);
console.log('색 · 토큰별', JSON.stringify(byCell));

const ids = new Set<string>();
let together = 0;
for (const r of v.results) {
  for (const x of r.rows) {
    if (x.before.base.toLowerCase() === x.after.base.toLowerCase()) continue;
    if ((tk.contrastRatio(x.after.foreground, x.before.base) ?? 0) + 1e-9 >= MIN) { together++; ids.add(r.id); }
  }
}
console.log(`바탕이 바뀐 칸 가운데 새 글자로는 옛 바탕도 4.5 를 넘던 칸: ${together}칸 · 색 스킴 ${ids.size}개`);

// 내려간 8곳 — 마우스 올림 바탕이 solid 글자와 4.5, 화면 바탕 위 글자로서도 4.5 를 함께 넘을 수 있는가. 상대 휘도 L 의 범위로 본다.
// 대비 4.5 는 (밝은 L + 0.05) / (어두운 L + 0.05) >= 4.5 이므로, 글자 · 화면 바탕 사이에 끼는 L 의 하한 · 상한을 구해 겹치는지 본다.
const L = (c: string) => tk.relativeLuminance(tk.parseColor(c));
for (const line of v.summary.asPageText.downList as string[]) {
  const id = line.split(' ')[0];
  const sem = sets.find(([s]) => s === id)![1];
  const row = v.results.find((r: { id: string }) => r.id === id).rows.find((x: { color: string }) => x.color === 'primary');
  const lf = L(row.after.foreground), lp = L(sem.background.base);
  const [lo, hi] = lf < lp ? [4.5 * (lf + 0.05) - 0.05, (lp + 0.05) / 4.5 - 0.05] : [4.5 * (lp + 0.05) - 0.05, (lf + 0.05) / 4.5 - 0.05];
  console.log(`${id}: 글자 ${row.after.foreground} · 화면 바탕 ${sem.background.base} → 마우스 올림 바탕 L ${lo.toFixed(3)}~${hi.toFixed(3)} ${lo <= hi ? '있음' : '없음'} · 브랜드 색 ${row.after.base} 를 화면 위 글자로 ${(tk.contrastRatio(row.after.base, sem.background.base) ?? 0).toFixed(2)}`);
}
