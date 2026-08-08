import { describe, expect, it } from 'vitest';
import {
  getDaysRemainingInCycle,
  getFullMoonForCycle,
  getMostRecentNewMoon,
  getPhaseFraction,
  getPhaseName,
  SYNODIC_MONTH_DAYS,
} from './moonPhase';

const MS_PER_DAY = 86_400_000;

// Real-world new moon instants (each is also a solar eclipse, so both date and time are
// well-documented) used to sanity-check the hand-rolled synodic-month math against
// NFR-4's 1-day accuracy requirement. The mean-synodic-month model used here is known to
// drift by several hours from the true instant (it doesn't correct for orbital
// eccentricity) — that's an accepted limitation for a 1-day-accuracy target, not a bug.
const KNOWN_NEW_MOON_INSTANTS_UTC = [
  Date.UTC(2024, 3, 8, 18, 21), // 2024-04-08 total solar eclipse
  Date.UTC(2024, 9, 2, 18, 49), // 2024-10-02 annular solar eclipse
  Date.UTC(2025, 2, 29, 10, 58), // 2025-03-29 partial solar eclipse
  Date.UTC(2025, 8, 21, 19, 54), // 2025-09-21 partial solar eclipse
];

describe('accuracy against known real-world new moon instants (NFR-4)', () => {
  for (const trueInstantMs of KNOWN_NEW_MOON_INSTANTS_UTC) {
    const label = new Date(trueInstantMs).toISOString();

    it(`resolves getMostRecentNewMoon to within 1 day of ${label}`, () => {
      // Probe well after the true instant so we're unambiguously in the same lunation,
      // regardless of what time of day the true new moon fell at.
      const probeDate = new Date(trueInstantMs + 20 * 60 * 60 * 1000);
      const resolved = getMostRecentNewMoon(probeDate);
      const diffHours = Math.abs(resolved.getTime() - trueInstantMs) / (60 * 60 * 1000);
      expect(diffHours).toBeLessThanOrEqual(24);
    });
  }
});

// The relationship tests below use the algorithm's own most-recent-new-moon as the
// reference point (rather than an assumed real-world instant), so they verify the math
// itself is internally consistent regardless of the model's few-hours drift from reality.
describe('phase math is internally consistent', () => {
  const referenceDate = new Date(Date.UTC(2024, 3, 9)); // arbitrary
  const newMoonDate = getMostRecentNewMoon(referenceDate);
  // A moment shortly after the computed new moon — avoids floating-point edge cases where
  // the exact computed instant can round to just-under-one-cycle instead of just-over-zero.
  const justAfterNewMoon = new Date(newMoonDate.getTime() + 0.01 * MS_PER_DAY);
  const fullMoonDate = getFullMoonForCycle(newMoonDate);

  it('treats its own most-recent new moon as phase "New Moon"', () => {
    expect(getPhaseName(newMoonDate)).toBe('New Moon');
    expect(getPhaseFraction(justAfterNewMoon)).toBeLessThan(0.05);
  });

  it('places the full moon at the synodic-month midpoint, phase "Full Moon"', () => {
    const diffDays = (fullMoonDate.getTime() - newMoonDate.getTime()) / MS_PER_DAY;
    expect(diffDays).toBeCloseTo(SYNODIC_MONTH_DAYS / 2, 1);
    expect(getPhaseName(fullMoonDate)).toBe('Full Moon');
    expect(getPhaseFraction(fullMoonDate)).toBeCloseTo(0.5, 1);
  });

  it('days remaining is close to a full synodic month right after a new moon', () => {
    const remaining = getDaysRemainingInCycle(justAfterNewMoon);
    expect(remaining).toBeGreaterThanOrEqual(29);
    expect(remaining).toBeLessThanOrEqual(30);
  });

  it('days remaining is close to 0 just before the next new moon', () => {
    const almostNextNewMoon = new Date(
      newMoonDate.getTime() + (SYNODIC_MONTH_DAYS - 0.1) * MS_PER_DAY,
    );
    expect(getDaysRemainingInCycle(almostNextNewMoon)).toBeLessThanOrEqual(1);
  });
});
