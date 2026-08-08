import type { Cycle } from '../types/models';

/** The ISO date that opens the cycle — new moon date for moon cycles, sabbat date for season cycles. */
export function getCycleStartDate(cycle: Cycle): string {
  return cycle.type === 'moon' ? cycle.newMoonDate : cycle.sabbatDate;
}

/** The traditional name associated with the cycle — moon name or sabbat name. */
export function getCycleLabel(cycle: Cycle): string {
  return cycle.type === 'moon' ? cycle.moonName : cycle.sabbatName;
}
