import type { PrimitivesHost } from './contract';

let host: PrimitivesHost | null = null;

/** 各端入口装配时调用 */
export function installPrimitives(impl: PrimitivesHost): void {
  host = impl;
}

/** 语义组件渲染时取实现；未装配立即失败 */
export function getPrimitives(): PrimitivesHost {
  if (!host) {
    throw new Error('UI 契约未装配：请在端入口调用 installDomPrimitives');
  }
  return host;
}
