export interface SabbatEntry {
  /** UTC calendar month, 0-11. */
  month: number;
  /** UTC calendar day of month. */
  day: number;
  name: string;
  description: string;
}

/**
 * The eight sabbats of the modern Wiccan Wheel of the Year. The four "cross-quarter"
 * days (Samhain, Imbolc, Beltane, Lammas) are fixed calendar dates in the tradition. The
 * four solar sabbats (Yule, Ostara, Litha, Mabon) technically align with the solstices and
 * equinoxes, which shift by up to a day or two year to year — this app uses a fixed
 * calendar-date approximation for all eight (see FR-27), consistent with its existing
 * zero-dependency, deterministic approach to date math (see lib/moon/moonPhase.ts).
 */
export const SABBAT_ATTRIBUTION =
  'The eight sabbats of the modern Wiccan Wheel of the Year. Samhain, Imbolc, Beltane, and Lammas are fixed cross-quarter dates; Yule, Ostara, Litha, and Mabon approximate the solstices and equinoxes with a fixed calendar date rather than the exact astronomical instant.';

export const WHEEL_OF_THE_YEAR_SABBATS: SabbatEntry[] = [
  { month: 1, day: 1, name: 'Imbolc', description: 'A festival of early spring and returning light, traditionally honoring the goddess Brigid.' },
  { month: 2, day: 21, name: 'Ostara', description: 'The spring equinox, marking balance between light and dark and the awakening of new growth.' },
  { month: 4, day: 1, name: 'Beltane', description: 'A fire festival celebrating fertility, union, and the full flourishing of spring into summer.' },
  { month: 5, day: 21, name: 'Litha', description: 'The summer solstice, the longest day of the year, honoring the sun at the height of its power.' },
  { month: 7, day: 1, name: 'Lammas', description: 'Also called Lughnasadh, the first harvest festival, honoring the grain harvest and the god Lugh.' },
  { month: 8, day: 21, name: 'Mabon', description: 'The autumn equinox, a second harvest festival marking balance before the descent into darkness.' },
  { month: 10, day: 1, name: 'Samhain', description: 'The final harvest and the Wiccan new year, honoring ancestors as the veil between worlds thins.' },
  { month: 11, day: 21, name: 'Yule', description: 'The winter solstice, the longest night, celebrating the rebirth of the sun.' },
];

export function getSabbatForMonthDay(month: number, day: number): SabbatEntry | undefined {
  return WHEEL_OF_THE_YEAR_SABBATS.find((entry) => entry.month === month && entry.day === day);
}
