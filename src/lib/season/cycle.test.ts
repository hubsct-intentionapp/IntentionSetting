import { describe, expect, it } from 'vitest';
import { buildSeasonCycleRecord, getSeasonBoundariesForDate } from './cycle';

describe('getSeasonBoundariesForDate', () => {
  it('derives the current sabbat, the next sabbat, and its name/description', () => {
    const probeDate = new Date(Date.UTC(2025, 7, 6)); // inside the Lammas season
    const boundaries = getSeasonBoundariesForDate(probeDate);

    expect(boundaries.sabbatName).toBe('Lammas');
    expect(boundaries.nextSabbatDate.getTime()).toBeGreaterThan(boundaries.sabbatDate.getTime());
    expect(boundaries.sabbatDescription).toBeTruthy();
  });
});

describe('buildSeasonCycleRecord', () => {
  it('serializes boundaries into ISO date-only strings on the persisted record', () => {
    const boundaries = getSeasonBoundariesForDate(new Date(Date.UTC(2025, 7, 6)));
    const record = buildSeasonCycleRecord('season-1', boundaries);

    expect(record.id).toBe('season-1');
    expect(record.type).toBe('season');
    expect(record.sabbatDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(record.nextSabbatDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(record.sabbatName).toBe(boundaries.sabbatName);
  });
});
