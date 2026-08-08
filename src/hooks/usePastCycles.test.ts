import { renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { usePastCycles } from './usePastCycles';
import { upsertCycle } from '../lib/storage/repository';
import type { MoonCycle, SeasonCycle } from '../types/models';

function makeCycle(overrides: Partial<MoonCycle>): MoonCycle {
  return {
    id: overrides.id ?? 'cycle',
    type: 'moon',
    newMoonDate: '2024-04-08',
    fullMoonDate: '2024-04-23',
    moonName: 'Pink Moon',
    moonNameDescription: 'desc',
    ...overrides,
  };
}

function makeSeasonCycle(overrides: Partial<SeasonCycle>): SeasonCycle {
  return {
    id: overrides.id ?? 'season-cycle',
    type: 'season',
    sabbatDate: '2025-08-01',
    nextSabbatDate: '2025-09-21',
    sabbatName: 'Lammas',
    sabbatDescription: 'desc',
    ...overrides,
  };
}

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('usePastCycles', () => {
  it('excludes the cycle containing today and sorts the rest newest first', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(Date.UTC(2024, 3, 9))); // within the 2024-04-08 cycle

    upsertCycle(makeCycle({ id: 'current', newMoonDate: '2024-04-08' }));
    upsertCycle(makeCycle({ id: 'older', newMoonDate: '2024-02-09' }));
    upsertCycle(makeCycle({ id: 'newer-past', newMoonDate: '2024-03-10' }));

    const { result } = renderHook(() => usePastCycles());

    expect(result.current.map((c) => c.id)).toEqual(['newer-past', 'older']);
  });

  it('excludes the current season cycle, independently of moon cycles', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(Date.UTC(2025, 7, 6))); // within the Lammas (2025-08-01) season

    upsertCycle(makeSeasonCycle({ id: 'current-season', sabbatDate: '2025-08-01' }));
    upsertCycle(makeSeasonCycle({ id: 'past-season', sabbatDate: '2025-05-01', sabbatName: 'Beltane' }));

    const { result } = renderHook(() => usePastCycles());

    expect(result.current.map((c) => c.id)).toEqual(['past-season']);
  });
});
