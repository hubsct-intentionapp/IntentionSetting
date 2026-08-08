import { useEffect, useState } from 'react';
import { buildCycleRecord, getCycleBoundariesForDate } from '../lib/moon/cycle';
import { getDaysRemainingInCycle, getPhaseFraction, getPhaseName } from '../lib/moon/moonPhase';
import { toISODate } from '../lib/dates';
import { getCycleByNewMoonDate, upsertCycle } from '../lib/storage/repository';
import { generateId } from '../lib/storage/id';
import type { MoonCycle, MoonPhaseName } from '../types/models';

export interface CurrentCycleResult {
  cycle: MoonCycle;
  /** True only for the render where this cycle was just created (the prior cycle just ended) — drives FR-13. */
  isNewlyCreated: boolean;
  phaseName: MoonPhaseName;
  phaseFraction: number;
  daysRemaining: number;
}

interface ResolvedCycle {
  cycle: MoonCycle;
  isNewlyCreated: boolean;
}

/**
 * Get-or-create for the cycle containing `now`. A cycle is always bound to its real
 * new-moon-to-new-moon dates (FR-6) — if no stored Cycle matches those dates yet, one is
 * created now, regardless of how many days into the cycle `now` already is.
 */
function resolveCurrentCycle(now: Date): ResolvedCycle {
  const boundaries = getCycleBoundariesForDate(now);
  const newMoonDate = toISODate(boundaries.newMoonDate);
  const existing = getCycleByNewMoonDate(newMoonDate);
  if (existing) {
    return { cycle: existing, isNewlyCreated: false };
  }
  const cycle = buildCycleRecord(generateId(), boundaries);
  upsertCycle(cycle);
  return { cycle, isNewlyCreated: true };
}

const LIVE_REFRESH_INTERVAL_MS = 60_000;

export function useCurrentCycle(): CurrentCycleResult {
  const [now, setNow] = useState(() => new Date());
  const [{ cycle, isNewlyCreated }] = useState(() => resolveCurrentCycle(now));

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), LIVE_REFRESH_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  return {
    cycle,
    isNewlyCreated,
    phaseName: getPhaseName(now),
    phaseFraction: getPhaseFraction(now),
    daysRemaining: getDaysRemainingInCycle(now),
  };
}
