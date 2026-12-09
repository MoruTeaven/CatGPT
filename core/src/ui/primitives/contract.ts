import type { CSSProperties, ReactNode } from 'react';

/**
 * UI 契约（BUILD-SPEC §3.5）：语义组件的类型定义。
 * 这里只有类型，没有实现——实现由各端注入（DOM / taro）。
 */

export type TextSize = 'title' | 'body' | 'caption';
export type StackDirection = 'column' | 'row';

export interface StackProps {
  direction?: StackDirection;
  gap?: number;
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between';
  padding?: number;
  style?: CSSProperties;
  children?: ReactNode;
}

export interface TextProps {
  size?: TextSize;
  color?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

export interface ButtonProps {
  onPress?: () => void;
  disabled?: boolean;
  style?: CSSProperties;
  children?: ReactNode;
  ariaLabel?: string;
}

export interface BoxProps {
  padding?: number;
  style?: CSSProperties;
  children?: ReactNode;
}

/** 单行/多行输入框（DOM: input / textarea） */
export interface InputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
  ariaLabel?: string;
  /** 键盘按下（DOM 传 event.key），用于 Enter 发送 */
  onKeyDown?: (key: string) => void;
  style?: CSSProperties;
}

export type IconName = 'send' | 'trash' | 'globe' | 'cat' | 'copy' | 'check';

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

export type StackComponent = (props: StackProps) => ReactNode;
export type TextComponent = (props: TextProps) => ReactNode;
export type ButtonComponent = (props: ButtonProps) => ReactNode;
export type BoxComponent = (props: BoxProps) => ReactNode;
export type InputComponent = (props: InputProps) => ReactNode;
export type IconComponent = (props: IconProps) => ReactNode;

/** 各端注入的实现集合 */
export interface PrimitivesHost {
  Stack: StackComponent;
  Text: TextComponent;
  Button: ButtonComponent;
  Box: BoxComponent;
  Input: InputComponent;
  Icon: IconComponent;
}
