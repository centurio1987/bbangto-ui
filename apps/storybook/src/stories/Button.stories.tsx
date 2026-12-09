import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@centurio1987/bbangto-ui-core';
import { contrastRatio, SOLID_FILL_CONTRAST_MIN } from '@centurio1987/bbangto-ui-tokens';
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
