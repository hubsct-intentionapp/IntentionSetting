import { readData, writeData } from './db';
import { generateId } from './id';
import type {
  Cycle,
  Intention,
  IntentionStatus,
  JournalEntry,
  JournalStatus,
  MoonCycle,
  SeasonCycle,
} from '../../types/models';

// The only module UI code/hooks should talk to for persistence — keeps localStorage
// details out of components and gives one seam to swap storage backends later if needed.

export function listCycles(): Cycle[] {
  return readData().cycles;
}

export function getCycleByNewMoonDate(newMoonDate: string): MoonCycle | undefined {
  return readData().cycles.find(
    (cycle): cycle is MoonCycle => cycle.type === 'moon' && cycle.newMoonDate === newMoonDate,
  );
}

export function getSeasonCycleBySabbatDate(sabbatDate: string): SeasonCycle | undefined {
  return readData().cycles.find(
    (cycle): cycle is SeasonCycle => cycle.type === 'season' && cycle.sabbatDate === sabbatDate,
  );
}

export function upsertCycle(cycle: Cycle): Cycle {
  const data = readData();
  const index = data.cycles.findIndex((existing) => existing.id === cycle.id);
  if (index >= 0) {
    data.cycles[index] = cycle;
  } else {
    data.cycles.push(cycle);
  }
  writeData(data);
  return cycle;
}

export interface CreateIntentionInput {
  cycleId: string;
  title: string;
  description?: string;
}

export function createIntention(input: CreateIntentionInput): Intention {
  const data = readData();
  const intention: Intention = {
    id: generateId(),
    cycleId: input.cycleId,
    title: input.title,
    description: input.description,
    createdAt: new Date().toISOString(),
    status: 'active',
  };
  data.intentions.push(intention);
  writeData(data);
  return intention;
}

export interface UpdateIntentionInput {
  title?: string;
  description?: string;
  status?: IntentionStatus;
}

export function updateIntention(id: string, updates: UpdateIntentionInput): Intention | undefined {
  const data = readData();
  const index = data.intentions.findIndex((intention) => intention.id === id);
  if (index === -1) return undefined;
  data.intentions[index] = { ...data.intentions[index], ...updates };
  writeData(data);
  return data.intentions[index];
}

/**
 * Deletes the intention. Journal entries that referenced it are kept (the user's own
 * writing shouldn't disappear) but have their intentionId cleared, so they fall back to
 * being general cycle reflections.
 */
export function deleteIntention(id: string): void {
  const data = readData();
  data.intentions = data.intentions.filter((intention) => intention.id !== id);
  data.journalEntries = data.journalEntries.map((entry) =>
    entry.intentionId === id ? { ...entry, intentionId: undefined } : entry,
  );
  writeData(data);
}

export function listIntentionsByCycle(cycleId: string): Intention[] {
  return readData().intentions.filter((intention) => intention.cycleId === cycleId);
}

export interface CreateJournalEntryInput {
  cycleId: string;
  intentionId?: string;
  content: string;
  status?: JournalStatus;
}

export function createJournalEntry(input: CreateJournalEntryInput): JournalEntry {
  const data = readData();
  const entry: JournalEntry = {
    id: generateId(),
    cycleId: input.cycleId,
    intentionId: input.intentionId,
    date: new Date().toISOString(),
    content: input.content,
    status: input.status,
  };
  data.journalEntries.push(entry);
  writeData(data);
  return entry;
}

export interface UpdateJournalEntryInput {
  content?: string;
  status?: JournalStatus;
}

export function updateJournalEntry(id: string, updates: UpdateJournalEntryInput): JournalEntry | undefined {
  const data = readData();
  const index = data.journalEntries.findIndex((entry) => entry.id === id);
  if (index === -1) return undefined;
  data.journalEntries[index] = { ...data.journalEntries[index], ...updates };
  writeData(data);
  return data.journalEntries[index];
}

export function deleteJournalEntry(id: string): void {
  const data = readData();
  data.journalEntries = data.journalEntries.filter((entry) => entry.id !== id);
  writeData(data);
}

/** Oldest first, per FR-12's "chronological list". */
export function listJournalEntriesByCycle(cycleId: string): JournalEntry[] {
  return readData()
    .journalEntries.filter((entry) => entry.cycleId === cycleId)
    .sort((a, b) => a.date.localeCompare(b.date));
}
