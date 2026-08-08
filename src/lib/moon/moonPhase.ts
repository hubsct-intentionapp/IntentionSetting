import type { MoonPhaseName } from '../../types/models';

const MS_PER_DAY = 86_400_000;
const SYNODIC_MONTH_DAYS = 29.530588861;

/** A known new moon instant (2000-01-06 18:14 UTC), used as the reference epoch. */
const REFERENCE_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14, 0);

const PHASE_NAMES: MoonPhaseName[] = [
  'New Moon',
  'Waxing Crescent',
  'First Quarter',
  'Waxing Gibbous',
  'Full Moon',
  'Waning Gibbous',
  'Last Quarter',
  'Waning Crescent',
];

/** Days elapsed since the most recent new moon, in [0, SYNODIC_MONTH_DAYS). */
export function getMoonAgeDays(date: Date): number {
  const daysSinceEpoch = (date.getTime() - REFERENCE_NEW_MOON_MS) / MS_PER_DAY;
  const age = daysSinceEpoch % SYNODIC_MONTH_DAYS;
  return age < 0 ? age + SYNODIC_MONTH_DAYS : age;
}

/** Position within the current cycle, in [0, 1). 0 = new moon, 0.5 = full moon. */
export function getPhaseFraction(date: Date): number {
  return getMoonAgeDays(date) / SYNODIC_MONTH_DAYS;
}

/** Buckets the continuous phase fraction into one of the 8 traditionally named phases (FR-1). */
export function getPhaseName(date: Date): MoonPhaseName {
  const fraction = getPhaseFraction(date);
  const index = Math.floor((fraction + 1 / 16) / (1 / 8)) % 8;
  return PHASE_NAMES[index];
}

/** The most recent new moon at or before the given date (FR-2). */
export function getMostRecentNewMoon(date: Date): Date {
  return new Date(date.getTime() - getMoonAgeDays(date) * MS_PER_DAY);
}

/** The next new moon strictly after the given date (FR-2). */
export function getNextNewMoon(date: Date): Date {
  return new Date(getMostRecentNewMoon(date).getTime() + SYNODIC_MONTH_DAYS * MS_PER_DAY);
}

/**
 * The full moon belonging to the cycle that starts at newMoonDate — approximated as the
 * midpoint of the synodic month, which is accurate enough for NFR-4's 1-day tolerance.
 */
export function getFullMoonForCycle(newMoonDate: Date): Date {
  return new Date(newMoonDate.getTime() + (SYNODIC_MONTH_DAYS / 2) * MS_PER_DAY);
}

/** Whole days remaining until the next new moon (FR-3). */
export function getDaysRemainingInCycle(date: Date): number {
  return Math.round((getNextNewMoon(date).getTime() - date.getTime()) / MS_PER_DAY);
}

export { SYNODIC_MONTH_DAYS };
