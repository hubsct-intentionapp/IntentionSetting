import { describe, expect, it } from 'vitest';
import { buildCycleRecord, getCycleBoundariesForDate } from './cycle';
import { getFullMoonForCycle } from './moonPhase';
import { getMoonNameForMonth } from './moonNames';

describe('FR-18: cycle naming uses the following full moon\'s month, not the new moon\'s month', () => {
  it('resolves a late-December new moon with a January full moon to "Wolf Moon", not "Cold Moon"', () => {
    const newMoonDate = new Date(Date.UTC(2023, 11, 20)); // Dec 20 (synthetic)
    const fullMoonDate = getFullMoonForCycle(newMoonDate);

    expect(fullMoonDate.getUTCMonth()).toBe(0); // lands in January

    const { name } = getMoonNameForMonth(fullMoonDate.getUTCMonth());
    expect(name).toBe('Wolf Moon');
    expect(name).not.toBe('Cold Moon');
  });
});

describe('getCycleBoundariesForDate', () => {
  it('derives consistent boundaries and a moon name keyed off the full moon month', () => {
    const probeDate = new Date(Date.UTC(2024, 3, 9)); // a day after the 2024-04-08 new moon
    const boundaries = getCycleBoundariesForDate(probeDate);

    expect(boundaries.fullMoonDate.getTime()).toBeGreaterThan(boundaries.newMoonDate.getTime());
    const expected = getMoonNameForMonth(boundaries.fullMoonDate.getUTCMonth());
    expect(boundaries.moonName).toBe(expected.name);
    expect(boundaries.moonNameDescription).toBe(expected.description);
  });
});

describe('buildCycleRecord', () => {
  it('serializes boundaries into ISO date-only strings on the persisted record', () => {
    const boundaries = getCycleBoundariesForDate(new Date(Date.UTC(2024, 3, 9)));
    const record = buildCycleRecord('cycle-1', boundaries);

    expect(record.id).toBe('cycle-1');
    expect(record.newMoonDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(record.fullMoonDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(record.moonName).toBe(boundaries.moonName);
  });
});
