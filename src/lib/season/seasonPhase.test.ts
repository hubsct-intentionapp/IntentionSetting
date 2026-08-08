import { describe, expect, it } from 'vitest';
import { getDaysRemainingInSeason, getMostRecentSabbat, getNextSabbat } from './seasonPhase';

describe('getMostRecentSabbat / getNextSabbat', () => {
  it('resolves a date well inside a season to that season\'s sabbat', () => {
    const probeDate = new Date(Date.UTC(2025, 7, 6)); // Aug 6, inside the Lammas (Aug 1) season
    const recent = getMostRecentSabbat(probeDate);

    expect(recent.entry.name).toBe('Lammas');
    expect(recent.date.toISOString().slice(0, 10)).toBe('2025-08-01');
  });

  it('resolves the next sabbat after a date inside a season', () => {
    const probeDate = new Date(Date.UTC(2025, 7, 6));
    const next = getNextSabbat(probeDate);

    expect(next.entry.name).toBe('Mabon');
    expect(next.date.toISOString().slice(0, 10)).toBe('2025-09-21');
  });

  it('resolves the calendar-year boundary between Yule (Dec 21) and Imbolc (Feb 1) to the prior year\'s Yule', () => {
    const probeDate = new Date(Date.UTC(2025, 0, 15)); // Jan 15, before that year's first sabbat
    const recent = getMostRecentSabbat(probeDate);

    expect(recent.entry.name).toBe('Yule');
    expect(recent.date.toISOString().slice(0, 10)).toBe('2024-12-21');
  });

  it('resolves the next sabbat across that same year boundary to Imbolc', () => {
    const probeDate = new Date(Date.UTC(2025, 0, 15));
    const next = getNextSabbat(probeDate);

    expect(next.entry.name).toBe('Imbolc');
    expect(next.date.toISOString().slice(0, 10)).toBe('2025-02-01');
  });

  it('treats a sabbat\'s own instant as "most recent" for itself, not "next"', () => {
    const sabbatInstant = new Date(Date.UTC(2025, 7, 1)); // exactly Lammas
    expect(getMostRecentSabbat(sabbatInstant).entry.name).toBe('Lammas');
    expect(getNextSabbat(sabbatInstant).entry.name).toBe('Mabon');
  });
});

describe('getDaysRemainingInSeason', () => {
  it('counts whole days until the next sabbat', () => {
    const probeDate = new Date(Date.UTC(2025, 8, 20)); // Sep 20, one day before Mabon (Sep 21)
    expect(getDaysRemainingInSeason(probeDate)).toBe(1);
  });
});
