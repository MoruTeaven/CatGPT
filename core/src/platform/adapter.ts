import type { CapabilityRegistry } from './capability';

/**
 * 平台适配器契约：core 里唯一允许触碰平台差异的地方。
 * 实现放在各 clients/<target>/src/adapter.ts。
 */
export interface PlatformAdapter {
  /** 平台标识，与 build.config.ts 的 target id 对齐 */
  readonly id: string;
  /** 展示名 */
  readonly label: string;
  /** 当前语言标签（BCP 47，如 zh-CN / en-US），用于 i18n 自动选择 */
  readonly language: string;
  /** 端能力注册表 */
  readonly capabilities: CapabilityRegistry;
  /** 复制文本（各端实现不同） */
  copyText(text: string): Promise<void>;
  /** 单调时间，便于测试替换 */
  now(): number;
}
