import { describe, expect, it } from 'vitest';
import { getMoonPhasePrompt, MOON_PHASE_PROMPTS } from './phasePrompts';

describe('getMoonPhasePrompt', () => {
  it('has exactly one entry per named phase', () => {
    expect(MOON_PHASE_PROMPTS).toHaveLength(8);
  });

  it('returns the matching entry for a given phase name', () => {
    expect(getMoonPhasePrompt('Full Moon').theme).toBe('Illuminate');
  });

  it('only New Moon has an intentionPrompt', () => {
    for (const entry of MOON_PHASE_PROMPTS) {
      if (entry.phaseName === 'New Moon') {
        expect(entry.intentionPrompt).toBeTruthy();
      } else {
        expect(entry.intentionPrompt).toBeUndefined();
      }
    }
  });
});
