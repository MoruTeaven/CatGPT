import { createElement } from 'react';
import { Cat, Check, Copy, Globe, Send, Trash2 } from 'lucide-react';
import {
  installPrimitives,
  type BoxProps,
  type ButtonProps,
  type IconName,
  type IconProps,
  type InputProps,
  type PrimitivesHost,
  type StackProps,
  type TextProps,
  type TextSize,
} from '@moruteaven/catgpt-core';

/**
 * UI 契约的 DOM 实现：web / uTools / ZTools 三个端共用。
 * 仅此文件出现平台标签；core/src/ui 由门禁保证无原生标签。
 */

const TEXT_SIZE_PX: Record<TextSize, number> = { title: 22, body: 15, caption: 13 };

const ICONS = {
  send: Send,
  trash: Trash2,
  globe: Globe,
  cat: Cat,
  copy: Copy,
  check: Check,
} satisfies Record<IconName, typeof Send>;

function Stack({ direction = 'column', gap = 0, align, justify, padding = 0, style, children }: StackProps) {
  return createElement('div', {
    style: {
      display: 'flex',
      flexDirection: direction,
      gap,
      alignItems: align,
      justifyContent: justify,
      padding,
      ...style,
    },
  }, children);
}

function Text({ size = 'body', color, style, children }: TextProps) {
  return createElement('span', {
    style: { fontSize: TEXT_SIZE_PX[size], color, ...style },
  }, children);
}

function Button({ onPress, disabled, style, children, ariaLabel }: ButtonProps) {
  return createElement('button', {
    onClick: onPress,
    disabled,
    'aria-label': ariaLabel,
    style: {
      padding: '8px 12px',
      border: '1px solid #d9d9e3',
      borderRadius: 10,
      background: '#fff',
      color: '#2b2b3a',
      fontSize: 14,
      cursor: disabled ? 'default' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style,
    },
  }, children);
}

function Box({ padding = 0, style, children }: BoxProps) {
  return createElement('div', { style: { padding, ...style } }, children);
}

function Input({ value, onChange, placeholder, ariaLabel, onKeyDown, style }: InputProps) {
  return createElement('input', {
    value,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
    onKeyDown: onKeyDown ? (e: { key: string }) => onKeyDown(e.key) : undefined,
    placeholder,
    'aria-label': ariaLabel,
    style: {
      width: '100%',
      boxSizing: 'border-box',
      padding: '10px 14px',
      border: '1px solid #d9d9e3',
      borderRadius: 10,
      fontSize: 15,
      outline: 'none',
      ...style,
    },
  });
}

function Icon({ name, size = 18, color = 'currentColor' }: IconProps) {
  return createElement(ICONS[name], { size, color, 'aria-hidden': true });
}

export const domPrimitives: PrimitivesHost = { Stack, Text, Button, Box, Input, Icon };

/** 各 Web 系端入口调用一次 */
export function installDomPrimitives(): void {
  installPrimitives(domPrimitives);
}
