import { WHEEL_OF_THE_YEAR_SABBATS, type SabbatEntry } from './sabbatNames';

const MS_PER_DAY = 86_400_000;

export interface SabbatInstant {
  date: Date;
  entry: SabbatEntry;
}

function sabbatInstantsForYear(year: number): SabbatInstant[] {
  return WHEEL_OF_THE_YEAR_SABBATS.map((entry) => ({
    date: new Date(Date.UTC(year, entry.month, entry.day)),
    entry,
  }));
}

/**
 * All sabbat instants for the given date's year plus the adjacent years, sorted
 * chronologically. The adjacent years are what let getMostRecentSabbat/getNextSabbat
 * resolve correctly across a calendar-year boundary (e.g. mid-January, before that year's
 * first sabbat, must resolve back to the prior December's Yule) without special-casing.
 */
function nearbySabbatInstants(date: Date): SabbatInstant[] {
  const year = date.getUTCFullYear();
  return [year - 1, year, year + 1]
    .flatMap(sabbatInstantsForYear)
    .sort((a, b) => a.date.getTime() - b.date.getTime());
}

/** The most recent sabbat at or before the given date. */
export function getMostRecentSabbat(date: Date): SabbatInstant {
  const instants = nearbySabbatInstants(date);
  const result = [...instants].reverse().find((instant) => instant.date.getTime() <= date.getTime());
  if (!result) throw new Error(`No sabbat found at or before ${date.toISOString()}`);
  return result;
}

/** The next sabbat strictly after the given date. */
export function getNextSabbat(date: Date): SabbatInstant {
  const instants = nearbySabbatInstants(date);
  const result = instants.find((instant) => instant.date.getTime() > date.getTime());
  if (!result) throw new Error(`No sabbat found after ${date.toISOString()}`);
  return result;
}

/** Whole days remaining until the next sabbat. */
export function getDaysRemainingInSeason(date: Date): number {
  return Math.round((getNextSabbat(date).date.getTime() - date.getTime()) / MS_PER_DAY);
}
