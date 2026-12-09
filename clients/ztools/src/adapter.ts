import {
  createCapabilityRegistry,
  createStorage,
  type PlatformAdapter,
  type StorageDriver,
} from '@moruteaven/catgpt-core';

interface DbStorage {
  getItem?(key: string): string | null;
  setItem?(key: string, value: string): void;
  removeItem?(key: string): void;
  getAll?(): Record<string, string>;
  clear?(): void;
}

interface ZtoolsApi {
  copyText?(text: string): boolean;
  dbStorage?: DbStorage;
}

declare global {
  interface Window {
    ztools?: ZtoolsApi;
    catgptHost?: { platform: string };
  }
}

/** dbStorage 是同步 API，这里 async 包一层统一成 Promise */
const driver: StorageDriver = {
  async readRaw(key) { return window.ztools?.dbStorage?.getItem?.(key) ?? null; },
  async writeRaw(key, value) { window.ztools?.dbStorage?.setItem?.(key, value); },
  async removeRaw(key) { window.ztools?.dbStorage?.removeItem?.(key); },
  async clearRaw() { window.ztools?.dbStorage?.clear?.(); },
  async keysRaw() { return Object.keys(window.ztools?.dbStorage?.getAll?.() ?? {}); },
};

export const ztoolsAdapter: PlatformAdapter = {
  id: 'ztools',
  label: 'ZTools',
  language: navigator.language || 'zh-CN',
  capabilities: createCapabilityRegistry({ storage: createStorage(driver) }),
  async copyText(text) { window.ztools?.copyText?.(text); },
  now: () => Date.now(),
};
