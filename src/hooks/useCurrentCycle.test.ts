import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useCurrentCycle } from './useCurrentCycle';
import { listCycles } from '../lib/storage/repository';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('useCurrentCycle', () => {
  it('creates and persists a cycle on first use, marking it newly created', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(Date.UTC(2024, 3, 9))); // a day after the 2024-04-08 new moon

    const { result } = renderHook(() => useCurrentCycle());

    expect(result.current.isNewlyCreated).toBe(true);
    expect(result.current.cycle.newMoonDate).toBe('2024-04-08');
    expect(listCycles()).toHaveLength(1);
  });

  it('reuses the existing cycle on a later visit within the same cycle, without re-creating it', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(Date.UTC(2024, 3, 9)));
    const first = renderHook(() => useCurrentCycle());
    const firstCycleId = first.result.current.cycle.id;
    first.unmount();

    // A "late start" visit several days into the same already-running cycle (FR-6).
    vi.setSystemTime(new Date(Date.UTC(2024, 3, 20)));
    const second = renderHook(() => useCurrentCycle());

    expect(second.result.current.isNewlyCreated).toBe(false);
    expect(second.result.current.cycle.id).toBe(firstCycleId);
    expect(listCycles()).toHaveLength(1);
  });

  it('exposes live phase info derived from the current date', () => {
    vi.useFakeTimers();
    // A day after the 2024-04-08 new moon, safely clear of the model's own instant so the
    // result isn't sensitive to the model's few-hours drift from the real-world instant.
    vi.setSystemTime(new Date(Date.UTC(2024, 3, 9, 12, 0)));

    const { result } = renderHook(() => useCurrentCycle());

    expect(result.current.daysRemaining).toBeGreaterThan(25);
  });
});
