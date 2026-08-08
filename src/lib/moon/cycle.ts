import { getFullMoonForCycle, getMostRecentNewMoon } from './moonPhase';
import { getMoonNameForMonth } from './moonNames';
import { toISODate } from '../dates';
import type { MoonCycle } from '../../types/models';

export interface CycleBoundaries {
  newMoonDate: Date;
  fullMoonDate: Date;
  moonName: string;
  moonNameDescription: string;
}

/**
 * Resolves the new moon, following full moon, and Old Farmer's Almanac name for the cycle
 * that contains `date`. Per FR-18, the name is keyed off the *full* moon's calendar month
 * (its traditional anchor point), not the new moon's month — this matters for cycles whose
 * new moon falls in one month but whose full moon lands in the next (e.g. a late-December
 * new moon with a January full moon resolves to "Wolf Moon", not "Cold Moon").
 */
export function getCycleBoundariesForDate(date: Date): CycleBoundaries {
  const newMoonDate = getMostRecentNewMoon(date);
  const fullMoonDate = getFullMoonForCycle(newMoonDate);
  const { name, description } = getMoonNameForMonth(fullMoonDate.getUTCMonth());
  return { newMoonDate, fullMoonDate, moonName: name, moonNameDescription: description };
}

/** Builds the persisted Cycle record for a given id + boundaries (pure — id supplied by caller). */
export function buildCycleRecord(id: string, boundaries: CycleBoundaries): MoonCycle {
  return {
    id,
    type: 'moon',
    newMoonDate: toISODate(boundaries.newMoonDate),
    fullMoonDate: toISODate(boundaries.fullMoonDate),
    moonName: boundaries.moonName,
    moonNameDescription: boundaries.moonNameDescription,
  };
}
