import type { Cycle, Intention, JournalEntry } from '../../types/models';

export const STORAGE_KEY = 'moonCycleIntentions:v1';
export const SCHEMA_VERSION = 2;

export interface StoredData {
  version: number;
  cycles: Cycle[];
  intentions: Intention[];
  journalEntries: JournalEntry[];
}

function emptyData(): StoredData {
  return { version: SCHEMA_VERSION, cycles: [], intentions: [], journalEntries: [] };
}

/**
 * v1 -> v2: Cycle gained a `type` discriminant ('moon' | 'season') when Wheel of the Year
 * season cycles were added. Every pre-v2 stored cycle is a moon cycle, so backfill it.
 */
function migrate(data: StoredData): StoredData {
  if (data.version >= SCHEMA_VERSION) return data;
  // Pre-v2 stored cycles don't statically have `type`, even though StoredData says they do
  // (that mismatch is exactly what migrate() exists to reconcile) — read them loosely here.
  const rawCycles = data.cycles as unknown as Record<string, unknown>[];
  return {
    ...data,
    version: SCHEMA_VERSION,
    cycles: rawCycles.map((cycle) => ('type' in cycle ? cycle : { ...cycle, type: 'moon' })) as unknown as Cycle[],
  };
}

function isStoredDataShape(value: unknown): value is StoredData {
  return (
    !!value &&
    typeof value === 'object' &&
    Array.isArray((value as StoredData).cycles) &&
    Array.isArray((value as StoredData).intentions) &&
    Array.isArray((value as StoredData).journalEntries)
  );
}

export function readData(): StoredData {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return emptyData();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isStoredDataShape(parsed)) return emptyData();
    return migrate(parsed);
  } catch {
    return emptyData();
  }
}

export function writeData(data: StoredData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export { isStoredDataShape };
