import type { StorageCapability } from './storage';

export type CapabilityId = 'storage';

export interface CapabilityMap {
  storage: StorageCapability;
}

export interface CapabilityRegistry {
  get<K extends CapabilityId>(id: K): CapabilityMap[K] | null;
  has(id: CapabilityId): boolean;
  readonly available: readonly CapabilityId[];
}

export function createCapabilityRegistry(
  entries: Partial<{ [K in CapabilityId]: CapabilityMap[K] }>,
): CapabilityRegistry {
  const available = Object.keys(entries).filter(
    (key) => entries[key as CapabilityId] != null,
  ) as CapabilityId[];

  return {
    available,
    get<K extends CapabilityId>(id: K): CapabilityMap[K] | null {
      return (entries[id] ?? null) as CapabilityMap[K] | null;
    },
    has(id: CapabilityId): boolean {
      return entries[id] != null;
    },
  };
}
