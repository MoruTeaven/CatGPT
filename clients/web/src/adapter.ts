import {
  createCapabilityRegistry,
  createStorage,
  type PlatformAdapter,
  type StorageDriver,
} from '@moruteaven/catgpt-core';

const driver: StorageDriver = {
  async readRaw(key) { return window.localStorage.getItem(key); },
  async writeRaw(key, value) { window.localStorage.setItem(key, value); },
  async removeRaw(key) { window.localStorage.removeItem(key); },
  async clearRaw() { window.localStorage.clear(); },
  async keysRaw() { return Object.keys(window.localStorage); },
};

export const webAdapter: PlatformAdapter = {
  id: 'web',
  label: 'Web',
  language: navigator.language || 'zh-CN',
  capabilities: createCapabilityRegistry({ storage: createStorage(driver) }),
  async copyText(text) { await navigator.clipboard?.writeText(text); },
  now: () => Date.now(),
};
