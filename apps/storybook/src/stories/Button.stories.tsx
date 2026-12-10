import type { Meta, StoryObj } from '@storybook/react';
import { Button, FoundationProvider, darkFoundation, lightFoundation } from '@centurio1987/bbangto-ui-core';
import {
  compositeOver,
  contrastRatio,
  cssVar,
  parseColor,
  PAGE_TEXT_CONTRAST_MIN,
  SOLID_FILL_CONTRAST_MIN,
  type RGBA,
} from '@centurio1987/bbangto-ui-tokens';
import { expect, userEvent, within } from 'storybook/test';

const meta = {
  title: 'ARCHETYPE/Components/Atoms/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['solid', 'outline', 'ghost', 'soft', 'gradient', 'link', 'neon'],
    },
    color: {
      control: 'select',
      options: ['primary', 'error', 'success', 'warning', 'neutral'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    fullWidth: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'Button',
    variant: 'solid',
    color: 'primary',
    size: 'md',
  },
};

export const Outline: Story = {
  args: {
    children: 'Button',
    variant: 'outline',
    color: 'primary',
  },
};

export const Ghost: Story = {
  args: {
    children: 'Button',
    variant: 'ghost',
    color: 'primary',
  },
};

export const Neutral: Story = {
  args: {
    children: 'Cancel',
    variant: 'outline',
    color: 'neutral',
  },
};

export const Disabled: Story = {
  args: {
    children: 'Not Allowed',
    variant: 'solid',
    disabled: true,
  },
};

export const Loading: Story = {
  args: {
    children: 'Saving',
    variant: 'solid',
    color: 'primary',
    loading: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = await canvas.findByRole('button', { name: /saving/i });
    // aria-busy must be set while loading
    await expect(button).toHaveAttribute('aria-busy', 'true');
    // Spinner (role="status") must be rendered inside the button
    const spinner = await canvas.findByRole('status');
    await expect(spinner).toBeVisible();
    // Clicking must not fire onClick while loading (acts disabled)
    await userEvent.click(button);
    await expect(button).toBeDisabled();
  },
};

export const Soft: Story = {
  args: {
    children: 'Soft',
    variant: 'soft',
    color: 'primary',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = await canvas.findByRole('button', { name: /soft/i });
    await expect(button).toBeVisible();
    const style = getComputedStyle(button);
    // soft variant applies a subtle background (not transparent) and a color foreground
    await expect(style.backgroundColor).not.toBe('');
    await expect(style.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    await expect(style.backgroundColor).not.toBe('transparent');
    await expect(style.color).not.toBe('');
  },
};

export const Gradient: Story = {
  args: {
    children: 'Gradient',
    variant: 'gradient',
    color: 'primary',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // 1. data-attr hook reflects the variant
    const root = canvasElement.querySelector('[data-bbangto-button-variant]');
    await expect(root?.getAttribute('data-bbangto-button-variant')).toBe('gradient');
    // 2. load-bearing chrome: the fill is a multi-stop linear gradient
    const button = await canvas.findByRole('button', { name: /gradient/i });
    const style = getComputedStyle(button);
    await expect(style.backgroundImage).toContain('gradient');
    await expect(style.boxShadow).not.toBe('');
    await expect(style.boxShadow).not.toBe('none');
    // 3. content slot renders
    await expect(button).toHaveTextContent('Gradient');
  },
};

export const Link: Story = {
  args: {
    children: 'Link',
    variant: 'link',
    color: 'primary',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // 1. data-attr hook reflects the variant
    const root = canvasElement.querySelector('[data-bbangto-button-variant]');
    await expect(root?.getAttribute('data-bbangto-button-variant')).toBe('link');
    // 2. load-bearing chrome: underlined, no fill, no border
    const button = await canvas.findByRole('button', { name: /link/i });
    const style = getComputedStyle(button);
    await expect(style.textDecorationLine).toContain('underline');
    await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(style.borderColor).toBe('rgba(0, 0, 0, 0)');
    // 3. content slot renders
    await expect(button).toHaveTextContent('Link');
  },
};

export const Neon: Story = {
  args: {
    children: 'Neon',
    variant: 'neon',
    color: 'primary',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // 1. data-attr hook reflects the variant
    const root = canvasElement.querySelector('[data-bbangto-button-variant]');
    await expect(root?.getAttribute('data-bbangto-button-variant')).toBe('neon');
    // 2. load-bearing chrome: solid saturated border + multi-spread glow
    const button = await canvas.findByRole('button', { name: /neon/i });
    const style = getComputedStyle(button);
    await expect(style.borderStyle).toContain('solid');
    await expect(style.boxShadow).not.toBe('');
    await expect(style.boxShadow).not.toBe('none');
    // multi-spread glow => more than one shadow layer. A single layer has at
    // most 4 length tokens (x/y/blur/spread); three stacked layers have many
    // more "px" tokens regardless of how the color serializes.
    await expect((style.boxShadow.match(/px/g) ?? []).length).toBeGreaterThan(4);
    // 3. content slot renders
    await expect(button).toHaveTextContent('Neon');
  },
};

export const Pill: Story = {
  args: {
    children: 'Pill',
    variant: 'solid',
    color: 'primary',
    shape: 'pill',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = await canvas.findByRole('button', { name: /pill/i });
    await expect(button).toBeVisible();
    const style = getComputedStyle(button);
    // pill shape resolves to a fully-rounded radius (large px value)
    const radius = parseFloat(style.borderRadius);
    await expect(Number.isNaN(radius)).toBe(false);
    await expect(radius).toBeGreaterThan(100);
  },
};

/**
 * KAN-091 — solid 버튼에 마우스를 올려도 글자색이 그 색의 foreground 토큰 그대로 남는다.
 * 고치기 전에는 마우스를 올렸을 때의 글자색이 기본 글자색(foreground.base)으로 남아 있어서, 흰 글자가 어두운 글자로 바뀌었다.
 * 버튼에 `transition: all` 이 걸려 있으므로 전환이 끝난 뒤의 글자색을 견준다 — 전환 첫 순간은 늘 올리기 전 색이다.
 */
const SOLID_COLORS = ['primary', 'error', 'success', 'warning', 'neutral'] as const;

const settle = async (el: HTMLElement) => {
  getComputedStyle(el).color; // 스타일을 다시 계산하게 해 전환을 시작시킨다
  await Promise.all(el.getAnimations().map((a) => a.finished));
};

export const SolidHoverKeepsForeground: Story = {
  name: 'Solid Hover Keeps Foreground',
  args: { children: 'Button', variant: 'solid' },
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      {SOLID_COLORS.map((c) => (
        <Button key={c} variant="solid" color={c}>{`solid ${c}`}</Button>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const rest: Record<string, string> = {};
    const hovered: Record<string, string> = {};
    for (const c of SOLID_COLORS) {
      const button = await canvas.findByRole('button', { name: `solid ${c}` });
      rest[c] = getComputedStyle(button).color;
      const restBg = button.style.backgroundColor;
      await userEvent.hover(button);
      // 마우스 처리가 돌았다 — 바탕은 마우스를 올렸을 때의 색으로 바뀐다
      await expect(button.style.backgroundColor).not.toBe(restBg);
      await settle(button);
      hovered[c] = getComputedStyle(button).color;
      await userEvent.unhover(button);
      await settle(button);
    }
    // 다섯 색 모두 마우스를 올린 뒤의 글자색이 올리기 전과 같다
    await expect(hovered).toEqual(rest);
  },
};

/**
 * 같은 시험을 dark · high-contrast 로도 돈다. 고치기 전에는 dark 에서 warning 까지 네 색, high-contrast 에서
 * primary · success · warning 이 마우스를 올리면 글자색이 바뀌었다(light 에서는 warning 이 기본 글자색과 같은 값이라 안 보인다).
 */
export const SolidHoverKeepsForegroundDark: Story = {
  ...SolidHoverKeepsForeground,
  name: 'Solid Hover Keeps Foreground (dark)',
  globals: { foundation: 'dark' },
};

export const SolidHoverKeepsForegroundHighContrast: Story = {
  ...SolidHoverKeepsForeground,
  name: 'Solid Hover Keeps Foreground (high-contrast)',
  globals: { foundation: 'high-contrast' },
};

/**
 * KAN-092 — solid 버튼 다섯 색의 글자가 쉴 때와 마우스를 올렸을 때 모두 바탕과 4.5:1(WCAG 1.4.3 본문 글자 AA)
 * 이상이다. 토큰 표(`SOLID_FILL_TOKENS`)만 재는 게이트는 Button 이 실제로 다른 짝을 그려도 모르므로, 여기서는
 * 브라우저가 계산한 글자색과 바탕색을 그대로 잰다. 고치기 전에는 세 테마의 neutral(테두리 색 바탕 위 기본 글자)과
 * high-contrast 의 error 가 걸렸다.
 */
export const SolidTextContrast: Story = {
  name: 'Solid Text Contrast',
  args: { children: 'Button', variant: 'solid' },
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      {SOLID_COLORS.map((c) => (
        <Button key={c} variant="solid" color={c}>{`solid ${c}`}</Button>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const below: string[] = [];
    const measure = (c: string, state: string, el: HTMLElement) => {
      const { color, backgroundColor } = getComputedStyle(el);
      const ratio = contrastRatio(color, backgroundColor);
      if (ratio == null || ratio + 1e-6 < SOLID_FILL_CONTRAST_MIN) {
        below.push(`${c} ${state}: 글자 ${color} / 바탕 ${backgroundColor} — ${ratio == null ? '측정 불가' : ratio.toFixed(2)}:1`);
      }
    };
    for (const c of SOLID_COLORS) {
      const button = await canvas.findByRole('button', { name: `solid ${c}` });
      await settle(button);
      measure(c, 'rest', button);
      await userEvent.hover(button);
      await settle(button);
      measure(c, 'hover', button);
      await userEvent.unhover(button);
      await settle(button);
    }
    await expect(below).toEqual([]);
  },
};

export const SolidTextContrastDark: Story = {
  ...SolidTextContrast,
  name: 'Solid Text Contrast (dark)',
  globals: { foundation: 'dark' },
};

export const SolidTextContrastHighContrast: Story = {
  ...SolidTextContrast,
  name: 'Solid Text Contrast (high-contrast)',
  globals: { foundation: 'high-contrast' },
};

/**
 * KAN-093 — 바탕을 칠하지 않고 화면 위에 그 색으로 글자를 쓰는 네 버튼(outline · ghost · link · neon)과, ghost 의 마우스
 * 올림과 같은 짝(subtle 위 화면 위 글자)을 그리는 soft(검토 2). 화면 바탕 위 한 줄과 카드 바탕 위 한 줄을 그린다.
 */
const PAGE_TEXT_VARIANTS = ['outline', 'ghost', 'link', 'neon', 'soft'] as const;
const PAGE_SURFACES = [
  { key: 'page', label: '', bg: cssVar('semantic', 'background', 'base') },
  { key: 'card', label: 'card ', bg: cssVar('semantic', 'background', 'elevated') },
] as const;

const PageTextGrid = () => (
  <div style={{ display: 'grid', gap: 12 }}>
    {PAGE_SURFACES.map((s) => (
      <div key={s.key} data-surface={s.key} style={{ background: s.bg, padding: 12, display: 'grid', gap: 8 }}>
        {PAGE_TEXT_VARIANTS.map((v) => (
          <div key={v} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {SOLID_COLORS.map((c) => (
              <Button key={c} variant={v} color={c}>{`${s.label}${v} ${c}`}</Button>
            ))}
          </div>
        ))}
      </div>
    ))}
  </div>
);

/** 요소 아래로 실제 칠해진 바탕 — 조상의 바탕색을 위에서부터 겹쳐, 처음 만나는 불투명 바탕 위에 합성한다. */
const paintedBg = (el: HTMLElement): RGBA | null => {
  const layers: RGBA[] = [];
  for (let n: HTMLElement | null = el; n; n = n.parentElement) {
    const c = parseColor(getComputedStyle(n).backgroundColor);
    if (!c || c.a === 0) continue;
    layers.push(c);
    if (c.a >= 1) break;
  }
  if (!layers.length || layers[layers.length - 1].a < 1) return null;
  return layers.reduceRight<RGBA | null>((under, top) => (under ? compositeOver(top, under) : top), null);
};

const rgbText = (c: RGBA | null) => (c ? `rgb(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)})` : '읽지 못함');

/**
 * KAN-093 — 네 버튼 다섯 색의 글자가 화면 바탕 · 카드 바탕 위에서, 그리고 마우스를 올려 바탕이 깔린 뒤에도
 * 4.5:1(WCAG 1.4.3 본문 글자 AA) 이상이다. 버튼 바탕은 투명이므로 조상까지 겹친 실제 바탕과 브라우저가 계산한 글자색을
 * 잰다. 고치기 전에는 세 테마의 neutral(테두리 색 글자)과 light 의 primary · warning, 마우스를 올렸을 때의 짝이 걸렸다.
 * soft 는 제 바탕(subtle) 위 글자를 잰다 — 고치기 전에는 subtle 위 base 글자라 dark 의 error 가 2.49 였다(검토 2).
 */
export const PageTextContrast: Story = {
  name: 'Page Text Contrast',
  args: { children: 'Button', variant: 'outline' },
  render: () => <PageTextGrid />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const below: string[] = [];
    const measure = (name: string, state: string, el: HTMLElement) => {
      const { color } = getComputedStyle(el);
      const bg = paintedBg(el);
      const ratio = bg ? contrastRatio(color, bg) : null;
      if (ratio == null || ratio + 1e-6 < PAGE_TEXT_CONTRAST_MIN) {
        below.push(`${name} ${state}: 글자 ${color} / 바탕 ${rgbText(bg)} — ${ratio == null ? '측정 불가' : ratio.toFixed(2)}:1`);
      }
    };
    for (const s of PAGE_SURFACES) {
      for (const v of PAGE_TEXT_VARIANTS) {
        for (const c of SOLID_COLORS) {
          const name = `${s.label}${v} ${c}`;
          const button = await canvas.findByRole('button', { name });
          await settle(button);
          measure(name, 'rest', button);
          await userEvent.hover(button);
          await settle(button);
          measure(name, 'hover', button);
          await userEvent.unhover(button);
          await settle(button);
        }
      }
    }
    await expect(below).toEqual([]);
  },
};

export const PageTextContrastDark: Story = {
  ...PageTextContrast,
  name: 'Page Text Contrast (dark)',
  globals: { foundation: 'dark' },
};

export const PageTextContrastHighContrast: Story = {
  ...PageTextContrast,
  name: 'Page Text Contrast (high-contrast)',
  globals: { foundation: 'high-contrast' },
};

/**
 * KAN-093 — 네 버튼과 soft 는 마우스를 올려도 글자색이 그대로다(solid 와 같은 규칙, KAN-091). 마우스를 올린 것은 outline ·
 * ghost 의 깔리는 바탕과 테두리, link 의 밑줄(1px → 2px), neon 의 테두리, soft 의 테두리(쉴 때 투명 → 그 색 base)로
 * 보인다. 고치기 전에는 글자가 hover 토큰으로 바뀌었고 link 밑줄 굵기와 soft 테두리는 그대로였다.
 */
export const PageTextHoverKeepsForeground: Story = {
  name: 'Page Text Hover Keeps Foreground',
  args: { children: 'Button', variant: 'outline' },
  render: () => <PageTextGrid />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const changed: string[] = [];
    for (const v of PAGE_TEXT_VARIANTS) {
      for (const c of SOLID_COLORS) {
        const name = `${v} ${c}`;
        const button = await canvas.findByRole('button', { name });
        await settle(button);
        const rest = getComputedStyle(button);
        const restColor = rest.color;
        const restThickness = rest.textDecorationThickness;
        const restBorder = rest.borderTopColor;
        await userEvent.hover(button);
        await settle(button);
        const hover = getComputedStyle(button);
        if (hover.color !== restColor) changed.push(`${name}: 글자 ${restColor} → ${hover.color}`);
        if (v === 'link') {
          await expect(restThickness, `${name} 쉴 때 밑줄`).not.toBe('2px');
          await expect(hover.textDecorationThickness, `${name} 마우스 올림 밑줄`).toBe('2px');
        }
        if (v === 'soft') {
          await expect(restBorder, `${name} 쉴 때 테두리`).toBe('rgba(0, 0, 0, 0)');
          await expect(hover.borderTopColor, `${name} 마우스 올림 테두리`).not.toBe('rgba(0, 0, 0, 0)');
        }
        await userEvent.unhover(button);
        await settle(button);
      }
    }
    await expect(changed).toEqual([]);
  },
};

export const PageTextHoverKeepsForegroundDark: Story = {
  ...PageTextHoverKeepsForeground,
  name: 'Page Text Hover Keeps Foreground (dark)',
  globals: { foundation: 'dark' },
};

/**
 * KAN-093 — 화면 위 글자 토큰 `text` 는 선택 키라, 없으면 Provider 가 CSS 변수를 낼 때 base 로 채운다. 그래서 바깥
 * Provider 가 `primary.text` 를 두고 안쪽 Provider 가 두지 않아도 안쪽 버튼은 바깥 값이 아니라 안쪽 base 로 그려진다.
 * 채우지 않으면 `--bbangto-semantic-primary-text` 가 바깥에서 상속돼 다른 테마의 글자색이 새어 든다.
 */
const OUTER_TEXT = '#123456';
const outerWithText = {
  ...lightFoundation,
  semantic: { ...lightFoundation.semantic, primary: { ...lightFoundation.semantic.primary, text: OUTER_TEXT } },
};

export const PageTextNestedProvider: Story = {
  name: 'Page Text Nested Provider',
  args: { children: 'Button', variant: 'outline' },
  render: () => (
    <FoundationProvider foundation={outerWithText} fonts="none">
      <Button variant="outline" color="primary">outer outline primary</Button>
      <FoundationProvider foundation={darkFoundation} fonts="none">
        <Button variant="outline" color="primary">inner outline primary</Button>
      </FoundationProvider>
    </FoundationProvider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const rgb = (hex: string) => {
      const c = parseColor(hex)!;
      return `rgb(${c.r}, ${c.g}, ${c.b})`;
    };
    const outer = await canvas.findByRole('button', { name: 'outer outline primary' });
    const inner = await canvas.findByRole('button', { name: 'inner outline primary' });
    await settle(outer);
    await settle(inner);
    await expect(getComputedStyle(outer).color).toBe(rgb(OUTER_TEXT));
    const innerPrimary = darkFoundation.semantic.primary as { base: string; text?: string };
    await expect(getComputedStyle(inner).color).toBe(rgb(innerPrimary.text ?? innerPrimary.base));
  },
};
