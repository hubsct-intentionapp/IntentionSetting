import { useState } from 'react';
import { getCycleBoundariesForDate } from '../lib/moon/cycle';
import { getSeasonBoundariesForDate } from '../lib/season/cycle';
import { getCycleStartDate } from '../lib/cycle';
import { toISODate } from '../lib/dates';
import { listCycles } from '../lib/storage/repository';
import type { Cycle } from '../types/models';

/**
 * Past cycles (both moon and season), newest first, excluding whichever cycle of each type
 * contains today (read-only — doesn't create anything).
 */
export function usePastCycles(): Cycle[] {
  const [cycles] = useState<Cycle[]>(() => {
    const now = new Date();
    const currentNewMoonDate = toISODate(getCycleBoundariesForDate(now).newMoonDate);
    const currentSabbatDate = toISODate(getSeasonBoundariesForDate(now).sabbatDate);
    return listCycles()
      .filter((cycle) =>
        cycle.type === 'moon' ? cycle.newMoonDate !== currentNewMoonDate : cycle.sabbatDate !== currentSabbatDate,
      )
      .sort((a, b) => getCycleStartDate(b).localeCompare(getCycleStartDate(a)));
  });
  return cycles;
}
