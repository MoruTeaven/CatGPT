import { createElement } from 'react';
import {
  Cat, Check, ChevronLeft, Copy, Edit3, Globe, Info, Menu, MessageSquare,
  MoreHorizontal, Plus, Send, Sparkles, Square, Trash2,
} from 'lucide-react';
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
import { CSS } from './styles';
import { AUI_CSS } from './aui/styles';

/**
 * UI 契约的 DOM 实现：web / uTools / ZTools 三个端共用。
 * 仅此目录出现平台标签；core/src/ui 由门禁保证无原生标签。
 */

const TEXT_SIZE_PX: Record<TextSize, number> = { title: 22, body: 15, caption: 13 };

const ICONS = {
  send: Send,
  trash: Trash2,
  globe: Globe,
  cat: Cat,
  copy: Copy,
  check: Check,
  plus: Plus,
  sidebar: ChevronLeft,
  message: MessageSquare,
  sparkles: Sparkles,
  more: MoreHorizontal,
  edit: Edit3,
  stop: Square,
  chevron: ChevronLeft,
  info: Info,
  menu: Menu,
} satisfies Record<IconName, typeof Send>;

let stylesInstalled = false;
function installStyles(): void {
  if (stylesInstalled || typeof document === 'undefined') return;
  stylesInstalled = true;
  const style = document.createElement('style');
  style.setAttribute('data-catgpt', '');
  style.textContent = CSS + '\n' + AUI_CSS;
  document.head.appendChild(style);
}

function Stack({ direction = 'column', gap = 0, align, justify, padding = 0, style, className, children }: StackProps) {
  return createElement('div', {
    className,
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

function Text({ size = 'body', color, style, className, children }: TextProps) {
  return createElement('span', {
    className,
    style: { fontSize: TEXT_SIZE_PX[size], color, ...style },
  }, children);
}

function Button({ onPress, disabled, style, className, children, ariaLabel, title }: ButtonProps) {
  return createElement('button', {
    className,
    onClick: onPress,
    disabled,
    'aria-label': ariaLabel,
    title,
    type: 'button',
    style,
  }, children);
}

function Box({ padding = 0, style, className, onClick, elementRef, children }: BoxProps) {
  return createElement('div', {
    className,
    onClick,
    ref: elementRef as (el: HTMLDivElement | null) => void,
    style: { padding, ...style },
  }, children);
}

function Input({ value, onChange, placeholder, multiline, ariaLabel, onKeyDown, style, className }: InputProps) {
  if (multiline) {
    return createElement('textarea', {
      className,
      value,
      rows: 1,
      onChange: (e: { target: { value: string } }) => onChange(e.target.value),
      onKeyDown: onKeyDown ? (e: { key: string; shiftKey: boolean }) => {
        if (e.key === 'Enter' && !e.shiftKey) onKeyDown(e.key);
      } : undefined,
      placeholder,
      'aria-label': ariaLabel,
      style,
    });
  }
  return createElement('input', {
    className,
    value,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
    onKeyDown: onKeyDown ? (e: { key: string }) => onKeyDown(e.key) : undefined,
    placeholder,
    'aria-label': ariaLabel,
    style,
  });
}

function Icon({ name, size = 18, color = 'currentColor', className }: IconProps) {
  return createElement(ICONS[name], { size, color, className, 'aria-hidden': true });
}

export const domPrimitives: PrimitivesHost = { Stack, Text, Button, Box, Input, Icon, installStyles };

/** 各 Web 系端入口调用一次 */
export function installDomPrimitives(): void {
  installStyles();
  installPrimitives(domPrimitives);
}

/** assistant-ui 驱动的完整聊天界面（新入口，替代旧的手工页面） */
export { AuiChat } from './aui/AuiChat';
