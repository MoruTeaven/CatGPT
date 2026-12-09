/**
 * KV 数据存储能力契约。底层由各端决定（localStorage / utools.dbStorage / …）。
 */
export interface StorageDriver {
  readRaw(key: string): Promise<string | null>;
  writeRaw(key: string, value: string): Promise<void>;
  removeRaw(key: string): Promise<void>;
  clearRaw(): Promise<void>;
  keysRaw(): Promise<string[]>;
}

export interface StorageCapability {
  readonly id: 'storage';
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
  has(key: string): Promise<boolean>;
  clear(): Promise<void>;
  clearAll(): Promise<void>;
  keys(): Promise<string[]>;
  namespace(ns: string): StorageCapability;
}

function parse<T>(raw: string | null): T | null {
  if (raw === null) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function createStorage(driver: StorageDriver, prefix = ''): StorageCapability {
  const fullKey = (key: string): string => (prefix ? `${prefix}:${key}` : key);

  return {
    id: 'storage',

    async get<T>(key: string): Promise<T | null> {
      return parse<T>(await driver.readRaw(fullKey(key)));
    },

    async set<T>(key: string, value: T): Promise<void> {
      await driver.writeRaw(fullKey(key), JSON.stringify(value));
    },

    async remove(key: string): Promise<void> {
      await driver.removeRaw(fullKey(key));
    },

    async has(key: string): Promise<boolean> {
      return (await driver.readRaw(fullKey(key))) !== null;
    },

    async clear(): Promise<void> {
      const all = await driver.keysRaw();
      const scoped = prefix ? all.filter((k) => k.startsWith(`${prefix}:`)) : all;
      for (const rawKey of scoped) await driver.removeRaw(rawKey);
    },

    async clearAll(): Promise<void> {
      await driver.clearRaw();
    },

    async keys(): Promise<string[]> {
      const all = await driver.keysRaw();
      return prefix
        ? all.filter((k) => k.startsWith(`${prefix}:`)).map((k) => k.slice(prefix.length + 1))
        : all;
    },

    namespace(ns: string): StorageCapability {
      return createStorage(driver, prefix ? `${prefix}:${ns}` : ns);
    },
  };
}
