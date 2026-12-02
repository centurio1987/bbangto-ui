import { describe, it, expect } from 'vitest';
import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { vizStyleGuideCatalog } from './index';

// KAN-080 S7 — 가이드 wrapper 가 바꾼 글자.
//
// KAN-080 부터 템플릿 · 분자가 그리는 원형도 가이드 wrapper 를 거친다. 그래서 wrapper 가 글자를 바꾸면 템플릿 그림의 글자도
// 바뀐다. 원자 Tag 는 label 을 이미 `[label]` 로 감싸 그리므로, Tag wrapper 가 label 에 괄호를 더하면 `[[PERSON]]` 처럼 겹친다.
// 가이드 30종의 Tag wrapper 를 그대로 그려 괄호가 한 겹인지 본다.

const textOf = (html: string) => html.replace(/<[^>]*>/g, '');

describe('Tag wrapper 는 괄호를 겹치지 않는다', () => {
  const withTag = vizStyleGuideCatalog.filter((g) => g.wrapperComponents?.Tag);

  it('Tag wrapper 를 등록한 가이드가 있다', () => {
    expect(withTag.length).toBeGreaterThan(0);
  });

  it.each(withTag.map((g) => g.name))('%s', (name) => {
    const g = withTag.find((x) => x.name === name)!;
    const Tag = g.wrapperComponents!.Tag as ComponentType<{ x: number; y: number; label: string }>;
    const text = textOf(renderToStaticMarkup(createElement('svg', null, createElement(Tag, { x: 0, y: 0, label: 'person' }))));
    expect({ name, text, nested: /\[[^\]]*\[|\][^[]*\]/.test(text) }).toEqual({ name, text, nested: false });
  });
});
