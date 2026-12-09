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

interface UtoolsApi {
  copyText?(text: string): boolean;
  dbStorage?: DbStorage;
}

declare global {
  interface Window {
    utools?: UtoolsApi;
    catgptHost?: { platform: string };
  }
}

/** dbStorage 是同步 API，这里 async 包一层统一成 Promise */
const driver: StorageDriver = {
  async readRaw(key) { return window.utools?.dbStorage?.getItem?.(key) ?? null; },
  async writeRaw(key, value) { window.utools?.dbStorage?.setItem?.(key, value); },
  async removeRaw(key) { window.utools?.dbStorage?.removeItem?.(key); },
  async clearRaw() { window.utools?.dbStorage?.clear?.(); },
  async keysRaw() { return Object.keys(window.utools?.dbStorage?.getAll?.() ?? {}); },
};

export const utoolsAdapter: PlatformAdapter = {
  id: 'utools',
  label: 'uTools',
  language: navigator.language || 'zh-CN',
  capabilities: createCapabilityRegistry({ storage: createStorage(driver) }),
  async copyText(text) { window.utools?.copyText?.(text); },
  now: () => Date.now(),
};
