export interface MoonNameEntry {
  /** UTC calendar month, 0-11. */
  month: number;
  name: string;
  description: string;
}

/**
 * These names are published by the Old Farmer's Almanac and are commonly (if loosely)
 * attributed to Algonquian-speaking peoples of the northeastern United States. They are
 * not a single universal Native American naming system — many nations keep their own
 * distinct lunar calendars — so the app labels this list by its actual source (FR-16)
 * rather than as a generic "Native American" tradition.
 */
export const MOON_NAME_ATTRIBUTION =
  "Names from the Old Farmer's Almanac, historically associated with Algonquian-speaking peoples of the northeastern United States. This is one specific, popularized naming tradition — not a universal Native American system.";

export const OLD_FARMERS_ALMANAC_MOON_NAMES: MoonNameEntry[] = [
  { month: 0, name: 'Wolf Moon', description: 'Named for wolves howling outside villages in the depths of winter.' },
  { month: 1, name: 'Snow Moon', description: 'Named for the heavy snowfall typical of this time of year.' },
  { month: 2, name: 'Worm Moon', description: 'Named for earthworm trails that appear as the ground begins to thaw.' },
  { month: 3, name: 'Pink Moon', description: 'Named for early spring wildflowers, including moss pink (Phlox subulata).' },
  { month: 4, name: 'Flower Moon', description: 'Named for the abundance of flowers blooming by this point in spring.' },
  { month: 5, name: 'Strawberry Moon', description: 'Named for the ripening of strawberries, ready for harvesting.' },
  { month: 6, name: 'Buck Moon', description: "Named for the new antlers that emerge on a buck's forehead this time of year." },
  { month: 7, name: 'Sturgeon Moon', description: 'Named for sturgeon, a fish once most readily caught this month.' },
  { month: 8, name: 'Corn Moon', description: 'Named for the ripening of corn; in years it falls nearest the autumnal equinox, this full moon is also called the Harvest Moon.' },
  { month: 9, name: "Hunter's Moon", description: 'Named for the traditional hunting season, as game fattens ahead of winter.' },
  { month: 10, name: 'Beaver Moon', description: 'Named for the setting of beaver traps before waters froze, or for beavers building their winter dams.' },
  { month: 11, name: 'Cold Moon', description: 'Named for the onset of winter cold as the year draws to a close.' },
];

export function getMoonNameForMonth(monthIndex: number): MoonNameEntry {
  const entry = OLD_FARMERS_ALMANAC_MOON_NAMES[monthIndex];
  if (!entry) {
    throw new Error(`Invalid month index: ${monthIndex}`);
  }
  return entry;
}
