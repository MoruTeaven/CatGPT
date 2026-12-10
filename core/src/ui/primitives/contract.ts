import type { CSSProperties, ReactNode } from 'react';

/**
 * UI 契约（BUILD-SPEC §3.5）：语义组件的类型定义。
 * 这里只有类型，没有实现——实现由各端注入（DOM / taro）。
 */

export type TextSize = 'title' | 'body' | 'caption';
export type StackDirection = 'column' | 'row';

/** 给端侧样式系统用的语义类名，不携带平台含义 */
export type SemanticClass = string;

export interface StackProps {
  direction?: StackDirection;
  gap?: number;
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between';
  padding?: number;
  style?: CSSProperties;
  className?: SemanticClass;
  children?: ReactNode;
}

export interface TextProps {
  size?: TextSize;
  color?: string;
  style?: CSSProperties;
  className?: SemanticClass;
  children?: ReactNode;
}

export interface ButtonProps {
  onPress?: () => void;
  disabled?: boolean;
  style?: CSSProperties;
  className?: SemanticClass;
  children?: ReactNode;
  ariaLabel?: string;
  title?: string;
}

export interface BoxProps {
  padding?: number;
  style?: CSSProperties;
  className?: SemanticClass;
  onClick?: () => void;
  /** 回调 ref，供滚动定位等场景使用（不暴露平台节点类型） */
  elementRef?: (element: unknown) => void;
  children?: ReactNode;
}

/** 单行/多行输入框（DOM: input / textarea） */
export interface InputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
  ariaLabel?: string;
  onKeyDown?: (key: string) => void;
  style?: CSSProperties;
  className?: SemanticClass;
}

export type IconName =
  | 'send' | 'trash' | 'globe' | 'cat' | 'copy' | 'check'
  | 'plus' | 'sidebar' | 'message' | 'sparkles' | 'more' | 'edit'
  | 'stop' | 'chevron' | 'info' | 'menu';

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  className?: SemanticClass;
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
  /** 端侧一次性注入全局样式（core 不写平台标签） */
  installStyles: () => void;
}
