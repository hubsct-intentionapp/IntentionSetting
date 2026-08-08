import { useEffect, useState } from 'react';
import { buildSeasonCycleRecord, getSeasonBoundariesForDate } from '../lib/season/cycle';
import { getDaysRemainingInSeason } from '../lib/season/seasonPhase';
import { toISODate } from '../lib/dates';
import { getSeasonCycleBySabbatDate, upsertCycle } from '../lib/storage/repository';
import { generateId } from '../lib/storage/id';
import type { SeasonCycle } from '../types/models';

export interface CurrentSeasonCycleResult {
  cycle: SeasonCycle;
  /** True only for the render where this cycle was just created (the prior season just ended). */
  isNewlyCreated: boolean;
  daysRemaining: number;
}

interface ResolvedSeasonCycle {
  cycle: SeasonCycle;
  isNewlyCreated: boolean;
}

/**
 * Get-or-create for the season cycle containing `now`, mirroring useCurrentCycle's
 * late-engagement rule (FR-6/FR-22): a season cycle is bound to its real sabbat-to-sabbat
 * dates — if no stored SeasonCycle matches those dates yet, one is created now, regardless
 * of how many days into the season `now` already is.
 */
function resolveCurrentSeasonCycle(now: Date): ResolvedSeasonCycle {
  const boundaries = getSeasonBoundariesForDate(now);
  const sabbatDate = toISODate(boundaries.sabbatDate);
  const existing = getSeasonCycleBySabbatDate(sabbatDate);
  if (existing) {
    return { cycle: existing, isNewlyCreated: false };
  }
  const cycle = buildSeasonCycleRecord(generateId(), boundaries);
  upsertCycle(cycle);
  return { cycle, isNewlyCreated: true };
}

const LIVE_REFRESH_INTERVAL_MS = 60_000;

export function useCurrentSeasonCycle(): CurrentSeasonCycleResult {
  const [now, setNow] = useState(() => new Date());
  const [{ cycle, isNewlyCreated }] = useState(() => resolveCurrentSeasonCycle(now));

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), LIVE_REFRESH_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  return {
    cycle,
    isNewlyCreated,
    daysRemaining: getDaysRemainingInSeason(now),
  };
}
