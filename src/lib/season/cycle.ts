import { getMostRecentSabbat, getNextSabbat } from './seasonPhase';
import { toISODate } from '../dates';
import type { SeasonCycle } from '../../types/models';

export interface SeasonBoundaries {
  sabbatDate: Date;
  nextSabbatDate: Date;
  sabbatName: string;
  sabbatDescription: string;
}

/** Resolves the sabbat, following sabbat, and name for the season cycle that contains `date`. */
export function getSeasonBoundariesForDate(date: Date): SeasonBoundaries {
  const { date: sabbatDate, entry } = getMostRecentSabbat(date);
  const { date: nextSabbatDate } = getNextSabbat(sabbatDate);
  return { sabbatDate, nextSabbatDate, sabbatName: entry.name, sabbatDescription: entry.description };
}

/** Builds the persisted SeasonCycle record for a given id + boundaries (pure — id supplied by caller). */
export function buildSeasonCycleRecord(id: string, boundaries: SeasonBoundaries): SeasonCycle {
  return {
    id,
    type: 'season',
    sabbatDate: toISODate(boundaries.sabbatDate),
    nextSabbatDate: toISODate(boundaries.nextSabbatDate),
    sabbatName: boundaries.sabbatName,
    sabbatDescription: boundaries.sabbatDescription,
  };
}
