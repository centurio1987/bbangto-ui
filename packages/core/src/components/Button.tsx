import React from 'react';
import { cssVar, PAGE_TEXT_TOKENS, SOLID_FILL_TOKENS } from '@centurio1987/bbangto-ui-tokens';
import { Spinner } from '../motion/Spinner';
import { FOCUS_RING, useFocusVisible } from '../a11y';

export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'soft' | 'gradient' | 'link' | 'neon';
export type ButtonColor = 'primary' | 'error' | 'success' | 'warning' | 'neutral';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonShape = 'rounded' | 'pill';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSize;
  shape?: ButtonShape;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'solid',
      color = 'primary',
      size = 'md',
      shape = 'rounded',
      fullWidth = false,
      loading = false,
      leftIcon,
      rightIcon,
      children,
      style,
      disabled,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    const { focusVisible, focusProps } = useFocusVisible<HTMLButtonElement>({ onFocus, onBlur });
    // Loading behaves like disabled for interaction, but stays visually "loading".
    const isInteractionDisabled = disabled || loading;
    // Determine colors
    let bg = 'transparent';
    let fg = cssVar('semantic', 'foreground', 'base');
    let border = 'transparent';

    let hoverBg = 'transparent';
    let hoverFg = fg;
    let hoverBorder = 'transparent';

    // Extra chrome that the base solid/outline/ghost/soft cascade never sets.
    // Each stays undefined for legacy variants so their render is untouched.
    let backgroundImage: string | undefined;
    let boxShadow: string | undefined;
    let textShadow: string | undefined;
    let textDecoration: string | undefined;
    let textDecorationThickness: string | undefined;
    let hoverDecorationThickness: string | undefined;

    const semanticPrefix = color === 'neutral' ? 'border' : color;
    const baseColor = color === 'neutral' ? cssVar('semantic', 'border', 'strong') : cssVar('semantic', semanticPrefix, 'base');
    const hoverColor = color === 'neutral' ? cssVar('semantic', 'border', 'focus') : cssVar('semantic', semanticPrefix, 'hover');
    const activeColor = color === 'neutral' ? cssVar('semantic', 'border', 'muted') : cssVar('semantic', semanticPrefix, 'active');

    // 바탕을 칠하지 않고 화면 위에 글자를 쓰는 네 버튼의 글자와 마우스 올림 바탕은 대비 게이트가 재는 토큰 이름 표
    // 그대로다 — 네 색은 화면 위 글자 토큰 `<색>.text`, neutral 은 기본 글자색이다. 테두리와 neon 빛은 그 색의 base
    // (neutral 은 border.strong) 그대로 둔다(KAN-093). soft 는 ghost 에 마우스를 올렸을 때와 같은 짝(subtle 위 화면 위
    // 글자)이라 같은 줄을 읽는다 — 게이트가 그 짝을 이미 잰다(KAN-093 검토 2).
    const pageText =
      variant === 'outline' || variant === 'ghost' || variant === 'link' || variant === 'neon'
        ? PAGE_TEXT_TOKENS[variant][color]
        : variant === 'soft'
          ? PAGE_TEXT_TOKENS.ghost[color]
          : null;
    const pageFg = pageText ? cssVar('semantic', ...pageText.fg) : fg;
    const pageHoverBg = pageText?.hoverBg ? cssVar('semantic', ...pageText.hoverBg) : 'transparent';

    if (variant === 'solid') {
      // 바탕 · 마우스 올림 바탕 · 글자는 대비 게이트가 재는 토큰 이름 표 그대로다 — 게이트가 재는 짝과 여기서 그리는
      // 짝이 어긋나지 않는다. neutral 은 기본 글자색 바탕 위 반전 글자, 마우스를 올리면 흐린 글자색 바탕이다(KAN-092).
      const solid = SOLID_FILL_TOKENS[color];
      bg = disabled ? cssVar('semantic', 'disabled', 'background') : cssVar('semantic', ...solid.bg);
      fg = disabled ? cssVar('semantic', 'disabled', 'foreground') : cssVar('semantic', ...solid.fg);
      hoverBg = disabled ? bg : cssVar('semantic', ...solid.hoverBg);
      // hoverFg 는 위에서 기본 글자색일 때 복사해 둔 값이다. 바탕만 바뀌고 글자는 쉴 때 글자 그대로 둔다(KAN-091).
      hoverFg = fg;
    } else if (variant === 'outline') {
      bg = 'transparent';
      fg = disabled ? cssVar('semantic', 'disabled', 'foreground') : pageFg;
      border = disabled ? cssVar('semantic', 'disabled', 'border') : baseColor;
      hoverBg = disabled ? bg : pageHoverBg;
      hoverBorder = disabled ? border : hoverColor;
      // 마우스를 올려도 글자는 그대로다 — 깔리는 바탕과 테두리로 보인다(solid 와 같은 규칙, KAN-091 · KAN-093).
      hoverFg = fg;
    } else if (variant === 'ghost') {
      bg = 'transparent';
      fg = disabled ? cssVar('semantic', 'disabled', 'foreground') : pageFg;
      hoverBg = disabled ? bg : pageHoverBg;
      hoverFg = fg;
    } else if (variant === 'soft') {
      // subtle 바탕 위 화면 위 글자다(neutral 은 background.sunken 위 기본 글자색). 고치기 전에는 subtle 위 base 글자라
      // 1160칸 가운데 829칸이 4.5 아래였다. 마우스를 올려도 글자는 그대로고 그 색 base 테두리로 보인다 — hover 글자색은
      // subtle 위에서 415칸이 4.5 아래다(KAN-093 검토 2).
      bg = disabled ? cssVar('semantic', 'disabled', 'background') : pageHoverBg;
      fg = disabled ? cssVar('semantic', 'disabled', 'foreground') : pageFg;
      hoverBg = bg;
      hoverBorder = disabled ? border : baseColor;
      hoverFg = fg;
    } else if (variant === 'gradient') {
      // Multi-stop linear gradient fill (no visible border) with optional
      // elevation. A flat solid/soft fill cannot express this chrome, so the
      // gradient is composed from existing color-scale tokens.
      bg = disabled ? cssVar('semantic', 'disabled', 'background') : baseColor;
      fg = disabled
        ? cssVar('semantic', 'disabled', 'foreground')
        : color === 'neutral'
          ? cssVar('semantic', 'foreground', 'inverse')
          : cssVar('semantic', color, 'foreground');
      backgroundImage = disabled
        ? undefined
        : `linear-gradient(135deg, ${baseColor} 0%, ${hoverColor} 50%, ${activeColor} 100%)`;
      boxShadow = disabled ? undefined : cssVar('shadow', 'lg');
      hoverBg = bg;
      hoverFg = fg;
    } else if (variant === 'link') {
      // Inline-link skeleton: no fill, no border, underlined text-color only.
      // Unlike ghost (which fills on hover), the chrome is the underline.
      bg = 'transparent';
      fg = disabled ? cssVar('semantic', 'disabled', 'foreground') : pageFg;
      textDecoration = 'underline';
      // 마우스를 올리면 글자색 대신 밑줄이 굵어진다(1px → 2px, KAN-093).
      textDecorationThickness = '1px';
      hoverDecorationThickness = disabled ? textDecorationThickness : '2px';
      hoverBg = 'transparent';
      hoverFg = fg;
    } else if (variant === 'neon') {
      // Transparent fill + saturated border + multi-spread outer glow and a
      // text-shadow glow. Pure CSS elevation that outline's flat border lacks.
      bg = 'transparent';
      fg = disabled ? cssVar('semantic', 'disabled', 'foreground') : pageFg;
      border = disabled ? cssVar('semantic', 'disabled', 'border') : baseColor;
      boxShadow = disabled
        ? undefined
        : `0 0 4px ${baseColor}, 0 0 8px ${baseColor}, 0 0 16px ${baseColor}`;
      textShadow = disabled ? undefined : `0 0 8px ${baseColor}`;
      hoverBg = 'transparent';
      hoverBorder = disabled ? border : hoverColor;
      hoverFg = fg;
    }

    // Determine sizes
    const paddingY = size === 'sm' ? cssVar('spacing', '6') : size === 'lg' ? cssVar('spacing', '16') : cssVar('spacing', '10');
    const paddingX = size === 'sm' ? cssVar('spacing', '12') : size === 'lg' ? cssVar('spacing', '24') : cssVar('spacing', '16');
    const fontSize = size === 'sm' ? cssVar('typography', 'scale', 'meta', 'fontSize') : size === 'lg' ? cssVar('typography', 'scale', 'h3', 'fontSize') : cssVar('typography', 'scale', 'meta', 'fontSize');
    const fontWeight = cssVar('typography', 'scale', 'meta', 'fontWeight');
    const lineHeight = cssVar('typography', 'scale', 'meta', 'lineHeight');

    const baseStyles: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: cssVar('spacing', '6'),
      width: fullWidth ? '100%' : 'fit-content',
      minWidth: fullWidth ? 'none' : 'fit-content',
      padding: `${paddingY} ${paddingX}`,
      backgroundColor: bg,
      backgroundImage,
      boxShadow,
      textShadow,
      textDecoration,
      textDecorationThickness,
      color: fg,
      border: `1px solid ${border}`,
      borderRadius: shape === 'pill' ? cssVar('radius', 'full') : cssVar('radius', 'md'),
      fontSize,
      fontWeight,
      lineHeight,
      fontFamily: cssVar('typography', 'fontFamily', 'sans'),
      cursor: isInteractionDisabled ? 'not-allowed' : 'pointer',
      transition: `all ${cssVar('motion', 'duration', 'fast')} ${cssVar('motion', 'easing', 'default')}`,
      ...(focusVisible ? FOCUS_RING : { outline: 'none' }),
      ...style,
    };

    // Spinner matches the small icon footprint and inherits the foreground color.
    const spinnerColor = disabled ? cssVar('semantic', 'disabled', 'foreground') : fg;

    return (
      <button
        ref={ref}
        disabled={isInteractionDisabled}
        aria-busy={loading || undefined}
        data-bbangto-button-variant={variant}
        style={baseStyles}
        onMouseEnter={(e) => {
          if (!isInteractionDisabled) {
            e.currentTarget.style.backgroundColor = hoverBg;
            e.currentTarget.style.borderColor = hoverBorder;
            e.currentTarget.style.color = hoverFg;
            if (hoverDecorationThickness) e.currentTarget.style.textDecorationThickness = hoverDecorationThickness;
          }
        }}
        onMouseLeave={(e) => {
          if (!isInteractionDisabled) {
            e.currentTarget.style.backgroundColor = bg;
            e.currentTarget.style.borderColor = border;
            e.currentTarget.style.color = fg;
            if (textDecorationThickness) e.currentTarget.style.textDecorationThickness = textDecorationThickness;
          }
        }}
        {...props}
        {...focusProps}
      >
        {loading ? (
          <span style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>
            <Spinner size={16} color={spinnerColor} />
          </span>
        ) : (
          leftIcon && <span style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>{leftIcon}</span>
        )}
        {children && <span style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 1 }}>{children}</span>}
        {rightIcon && <span style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
