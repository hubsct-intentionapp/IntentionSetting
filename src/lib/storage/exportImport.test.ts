import { beforeEach, describe, expect, it } from 'vitest';
import { exportData, importData } from './exportImport';
import { createIntention, listCycles, listIntentionsByCycle, upsertCycle } from './repository';
import type { Cycle } from '../../types/models';

const cycle: Cycle = {
  id: 'cycle-1',
  type: 'moon',
  newMoonDate: '2024-04-08',
  fullMoonDate: '2024-04-23',
  moonName: 'Pink Moon',
  moonNameDescription: 'Named for early spring wildflowers.',
};

beforeEach(() => {
  localStorage.clear();
});

describe('exportData / importData round trip', () => {
  it('round-trips cycles and intentions through export then import', () => {
    upsertCycle(cycle);
    createIntention({ cycleId: cycle.id, title: 'Rest more' });

    const exported = exportData();
    localStorage.clear();
    expect(listCycles()).toEqual([]);

    const result = importData(exported);

    expect(result.success).toBe(true);
    expect(listCycles()).toEqual([cycle]);
    expect(listIntentionsByCycle(cycle.id)).toHaveLength(1);
  });
});

describe('importData validation', () => {
  it('rejects invalid JSON', () => {
    const result = importData('not json{{{');
    expect(result.success).toBe(false);
    expect(result.error).toBeTruthy();
  });

  it('rejects JSON that does not match the expected shape', () => {
    const result = importData(JSON.stringify({ foo: 'bar' }));
    expect(result.success).toBe(false);
    expect(result.error).toBeTruthy();
  });

  it('does not overwrite existing data on a failed import', () => {
    upsertCycle(cycle);
    importData('not json{{{');
    expect(listCycles()).toEqual([cycle]);
  });
});
