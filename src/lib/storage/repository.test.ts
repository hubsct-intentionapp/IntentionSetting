import { beforeEach, describe, expect, it } from 'vitest';
import {
  createIntention,
  createJournalEntry,
  deleteIntention,
  deleteJournalEntry,
  getCycleByNewMoonDate,
  getSeasonCycleBySabbatDate,
  listCycles,
  listIntentionsByCycle,
  listJournalEntriesByCycle,
  updateIntention,
  updateJournalEntry,
  upsertCycle,
} from './repository';
import type { MoonCycle, SeasonCycle } from '../../types/models';

function makeCycle(overrides: Partial<MoonCycle> = {}): MoonCycle {
  return {
    id: 'cycle-1',
    type: 'moon',
    newMoonDate: '2024-04-08',
    fullMoonDate: '2024-04-23',
    moonName: 'Pink Moon',
    moonNameDescription: 'Named for early spring wildflowers.',
    ...overrides,
  };
}

function makeSeasonCycle(overrides: Partial<SeasonCycle> = {}): SeasonCycle {
  return {
    id: 'season-cycle-1',
    type: 'season',
    sabbatDate: '2025-08-01',
    nextSabbatDate: '2025-09-21',
    sabbatName: 'Lammas',
    sabbatDescription: 'The first harvest festival.',
    ...overrides,
  };
}

beforeEach(() => {
  localStorage.clear();
});

describe('cycles', () => {
  it('upserts and lists cycles, and finds by new moon date', () => {
    const cycle = makeCycle();
    upsertCycle(cycle);

    expect(listCycles()).toEqual([cycle]);
    expect(getCycleByNewMoonDate('2024-04-08')).toEqual(cycle);
    expect(getCycleByNewMoonDate('2099-01-01')).toBeUndefined();
  });

  it('updates in place on a second upsert with the same id', () => {
    upsertCycle(makeCycle());
    upsertCycle(makeCycle({ moonName: 'Updated Name' }));

    expect(listCycles()).toHaveLength(1);
    expect(listCycles()[0]).toMatchObject({ moonName: 'Updated Name' });
  });

  it('upserts and finds season cycles by sabbat date, distinct from moon cycles', () => {
    const moonCycle = makeCycle();
    const seasonCycle = makeSeasonCycle();
    upsertCycle(moonCycle);
    upsertCycle(seasonCycle);

    expect(listCycles()).toEqual([moonCycle, seasonCycle]);
    expect(getSeasonCycleBySabbatDate('2025-08-01')).toEqual(seasonCycle);
    expect(getSeasonCycleBySabbatDate('2099-01-01')).toBeUndefined();
    expect(getCycleByNewMoonDate('2025-08-01')).toBeUndefined();
  });
});

describe('intentions', () => {
  it('creates an intention scoped to a cycle, defaulting to active status', () => {
    const intention = createIntention({ cycleId: 'cycle-1', title: 'Rest more' });

    expect(intention.status).toBe('active');
    expect(intention.cycleId).toBe('cycle-1');
    expect(listIntentionsByCycle('cycle-1')).toEqual([intention]);
  });

  it('updates and deletes intentions', () => {
    const intention = createIntention({ cycleId: 'cycle-1', title: 'Rest more' });
    const updated = updateIntention(intention.id, { status: 'completed' });

    expect(updated?.status).toBe('completed');

    deleteIntention(intention.id);
    expect(listIntentionsByCycle('cycle-1')).toEqual([]);
  });

  it('clears the intentionId on journal entries when the intention is deleted, without deleting the entries', () => {
    const intention = createIntention({ cycleId: 'cycle-1', title: 'Rest more' });
    const entry = createJournalEntry({
      cycleId: 'cycle-1',
      intentionId: intention.id,
      content: 'Feeling good about this.',
    });

    deleteIntention(intention.id);

    const entries = listJournalEntriesByCycle('cycle-1');
    expect(entries).toHaveLength(1);
    expect(entries[0].id).toBe(entry.id);
    expect(entries[0].intentionId).toBeUndefined();
  });
});

describe('journal entries', () => {
  it('creates, lists chronologically, updates, and deletes entries', () => {
    const first = createJournalEntry({ cycleId: 'cycle-1', content: 'Day one.' });
    const second = createJournalEntry({ cycleId: 'cycle-1', content: 'Day two.' });

    const entries = listJournalEntriesByCycle('cycle-1');
    expect(entries.map((e) => e.id)).toEqual([first.id, second.id]);

    const updated = updateJournalEntry(first.id, { status: 'on-track' });
    expect(updated?.status).toBe('on-track');

    deleteJournalEntry(second.id);
    expect(listJournalEntriesByCycle('cycle-1').map((e) => e.id)).toEqual([first.id]);
  });

  it('scopes entries by cycle', () => {
    createJournalEntry({ cycleId: 'cycle-1', content: 'For cycle 1.' });
    createJournalEntry({ cycleId: 'cycle-2', content: 'For cycle 2.' });

    expect(listJournalEntriesByCycle('cycle-1')).toHaveLength(1);
    expect(listJournalEntriesByCycle('cycle-2')).toHaveLength(1);
  });
});
