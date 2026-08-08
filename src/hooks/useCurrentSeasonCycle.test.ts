import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useCurrentSeasonCycle } from './useCurrentSeasonCycle';
import { listCycles } from '../lib/storage/repository';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('useCurrentSeasonCycle', () => {
  it('creates and persists a season cycle on first use, marking it newly created', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(Date.UTC(2025, 7, 6))); // inside the Lammas (2025-08-01) season

    const { result } = renderHook(() => useCurrentSeasonCycle());

    expect(result.current.isNewlyCreated).toBe(true);
    expect(result.current.cycle.type).toBe('season');
    expect(result.current.cycle.sabbatDate).toBe('2025-08-01');
    expect(listCycles()).toHaveLength(1);
  });

  it('reuses the existing season cycle on a later visit within the same season, without re-creating it', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(Date.UTC(2025, 7, 6)));
    const first = renderHook(() => useCurrentSeasonCycle());
    const firstCycleId = first.result.current.cycle.id;
    first.unmount();

    // A "late start" visit several weeks into the same already-running season (FR-23).
    vi.setSystemTime(new Date(Date.UTC(2025, 8, 1)));
    const second = renderHook(() => useCurrentSeasonCycle());

    expect(second.result.current.isNewlyCreated).toBe(false);
    expect(second.result.current.cycle.id).toBe(firstCycleId);
    expect(listCycles()).toHaveLength(1);
  });

  it('exposes days remaining derived from the current date', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(Date.UTC(2025, 7, 6))); // Aug 6, well before Mabon (Sep 21)

    const { result } = renderHook(() => useCurrentSeasonCycle());

    expect(result.current.daysRemaining).toBeGreaterThan(40);
  });
});
