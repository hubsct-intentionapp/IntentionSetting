import { describe, expect, it } from 'vitest';
import { getSabbatPrompt, SABBAT_PROMPTS } from './sabbatPrompts';
import { WHEEL_OF_THE_YEAR_SABBATS } from './sabbatNames';

describe('getSabbatPrompt', () => {
  it('has exactly one entry per sabbat, matching the sabbat name table', () => {
    expect(SABBAT_PROMPTS).toHaveLength(WHEEL_OF_THE_YEAR_SABBATS.length);
    const promptNames = SABBAT_PROMPTS.map((entry) => entry.sabbatName).sort();
    const sabbatNames = WHEEL_OF_THE_YEAR_SABBATS.map((entry) => entry.name).sort();
    expect(promptNames).toEqual(sabbatNames);
  });

  it('returns the matching entry for a given sabbat name', () => {
    expect(getSabbatPrompt('Lammas').theme).toBe('First Harvest');
  });
});
