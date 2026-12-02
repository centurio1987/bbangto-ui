import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { VisualizationStyleGuideProvider } from '../../styleGuide/VisualizationStyleGuideProvider';
import type { VisualizationStyleGuide } from '../../styleGuide/VisualizationStyleGuide';
import { baseVisualizationFoundation } from '../../tokens/base';
import { Node as RawNode } from '../../atoms/Node';
import { AutoSizeNode as RawAutoSizeNode } from '../../molecules/AutoSizeNode';
import { Node } from './Node';
import { AutoSizeNode } from './AutoSizeNode';

/** 대리 부품(KAN-080 S6) — 템플릿 그림 전체로 보는 것은 `templates/wrapperRouting.test.tsx` 다. 여기서는 대리 부품 자신을 본다. */

const plain: VisualizationStyleGuide = { name: 'plain', foundations: baseVisualizationFoundation };
const box = { id: 'a', x: 0, y: 0, width: 80, height: 40 };

describe('대리 부품', () => {
  it('가이드에 wrapper 가 없으면 원형과 같은 마크업이다(Provider 밖 · wrapper 없는 가이드)', () => {
    const raw = renderToStaticMarkup(<svg><RawNode {...box} /></svg>);
    expect(renderToStaticMarkup(<svg><Node {...box} /></svg>)).toBe(raw);
    const inPlain = (el: React.ReactElement) =>
      renderToStaticMarkup(
        <VisualizationStyleGuideProvider styleGuide={plain} fonts="none">
          <svg>{el}</svg>
        </VisualizationStyleGuideProvider>,
      );
    expect(inPlain(<Node {...box} />)).toBe(inPlain(<RawNode {...box} />));
  });

  it('wrapper 에 같은 props 와 ref 를 넘긴다', () => {
    const seen: { props?: Record<string, unknown> } = {};
    const W = (props: Record<string, unknown>) => {
      seen.props = props;
      return <RawNode {...(props as typeof box)} />;
    };
    const ref = React.createRef<SVGGElement>();
    const guide: VisualizationStyleGuide = { ...plain, wrapperComponents: { Node: W } };
    renderToStaticMarkup(
      <VisualizationStyleGuideProvider styleGuide={guide} fonts="none">
        <svg>
          <Node {...box} ref={ref} />
        </svg>
      </VisualizationStyleGuideProvider>,
    );
    const { ref: got, ...rest } = seen.props ?? {};
    expect(rest).toEqual(box);
    expect(got).toBe(ref);
  });

  it('원형의 정적 함수 vizBoxes 를 보인다 — Canvas 가 자식 상자를 registry 에 올릴 때 쓴다', () => {
    expect((AutoSizeNode as unknown as { vizBoxes?: unknown }).vizBoxes).toBe(
      (RawAutoSizeNode as unknown as { vizBoxes?: unknown }).vizBoxes,
    );
    expect(typeof (AutoSizeNode as unknown as { vizBoxes?: unknown }).vizBoxes).toBe('function');
    expect((Node as unknown as { vizBoxes?: unknown }).vizBoxes).toBeUndefined();
  });

  it('atoms · molecules 의 공개 컴포넌트마다 대리 부품 파일이 하나씩 있다(Canvas · Markers 빼고)', () => {
    const src = join(__dirname, '..', '..');
    const names = new Set<string>();
    for (const idx of ['atoms/index.ts', 'molecules/index.ts']) {
      for (const m of readFileSync(join(src, idx), 'utf8').matchAll(/export\s+\{([^}]*)\}\s+from/g)) {
        for (const spec of m[1]!.split(',').map((s) => s.trim())) {
          if (/^[A-Z](?=\w*[a-z])\w*$/.test(spec) && spec !== 'Canvas' && spec !== 'Markers') names.add(spec);
        }
      }
    }
    const files = readdirSync(__dirname)
      .filter((f) => /^[A-Z]\w*\.tsx$/.test(f))
      .map((f) => f.replace(/\.tsx$/, ''));
    expect(files.sort()).toEqual([...names].sort());
    for (const f of files) {
      expect(readFileSync(join(__dirname, `${f}.tsx`), 'utf8')).toContain(`export const ${f} = /* @__PURE__ */ wrappable('${f}', () => Raw);`);
    }
  });
});
