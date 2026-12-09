import { createElement } from 'react';
import type {
  BoxComponent,
  ButtonComponent,
  IconComponent,
  InputComponent,
  StackComponent,
  TextComponent,
  PrimitivesHost,
} from './contract';
import { getPrimitives } from './host';

/**
 * 语义组件：页面只 import 这里的名字，永不写平台标签。
 * 实现由端入口注入（见 host.ts 与 BUILD-SPEC §3.5）。
 */
export const Stack: StackComponent = (props) => createElement(getPrimitives().Stack, props);
export const Text: TextComponent = (props) => createElement(getPrimitives().Text, props);
export const Button: ButtonComponent = (props) => createElement(getPrimitives().Button, props);
export const Box: BoxComponent = (props) => createElement(getPrimitives().Box, props);
export const Input: InputComponent = (props) => createElement(getPrimitives().Input, props);
export const Icon: IconComponent = (props) => createElement(getPrimitives().Icon, props);

export type {
  StackProps,
  TextProps,
  ButtonProps,
  BoxProps,
  InputProps,
  IconProps,
  IconName,
  TextSize,
  StackDirection,
  StackComponent,
  TextComponent,
  ButtonComponent,
  BoxComponent,
  InputComponent,
  IconComponent,
  PrimitivesHost,
} from './contract';
export { installPrimitives } from './host';
