import { isStoredDataShape, readData, SCHEMA_VERSION, writeData } from './db';

/** Serializes all stored data for a manual backup/transfer download (NFR-2). */
export function exportData(): string {
  return JSON.stringify(readData(), null, 2);
}

export interface ImportResult {
  success: boolean;
  error?: string;
}

/**
 * Replaces all stored data with the given JSON, after validating its shape. Imported JSON
 * is user-supplied (effectively untrusted) so this returns a result rather than throwing.
 */
export function importData(json: string): ImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    return { success: false, error: 'That file is not valid JSON.' };
  }

  if (!isStoredDataShape(parsed)) {
    return { success: false, error: "That file doesn't match the expected data shape." };
  }

  writeData({ ...parsed, version: SCHEMA_VERSION });
  return { success: true };
}
