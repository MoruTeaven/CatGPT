export { App } from './ui/App';
export type { PlatformAdapter } from './platform/adapter';
export type { CapabilityId, CapabilityMap, CapabilityRegistry } from './platform/capability';
export { createCapabilityRegistry } from './platform/capability';
export type { StorageCapability, StorageDriver } from './platform/storage';
export { createStorage } from './platform/storage';
export { generateMeow, type MeowLocale } from './domain/meow';
export {
  createSession,
  loadSessions,
  saveSessions,
  sessionTitle,
  type ChatMessage,
  type ChatSession,
} from './domain/chat';
export { detectLocale, localeName, t, LOCALES, type Messages } from './i18n';
export {
  Stack,
  Text,
  Button,
  Box,
  Input,
  Icon,
  installPrimitives,
} from './ui/primitives';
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
  PrimitivesHost,
} from './ui/primitives';

declare global {
  /** 构建期注入的版本号与平台标识（由 matcha define 注入） */
  const __APP_VERSION__: string;
  const __PLATFORM__: string;
}
