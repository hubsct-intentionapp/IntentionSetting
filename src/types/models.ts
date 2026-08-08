export type MoonPhaseName =
  | 'New Moon'
  | 'Waxing Crescent'
  | 'First Quarter'
  | 'Waxing Gibbous'
  | 'Full Moon'
  | 'Waning Gibbous'
  | 'Last Quarter'
  | 'Waning Crescent';

export type IntentionStatus = 'active' | 'completed' | 'abandoned';

export type JournalStatus = 'on-track' | 'needs-attention' | 'completed';

export interface MoonCycle {
  id: string;
  type: 'moon';
  /** ISO date string (UTC midnight) of the cycle's new moon. */
  newMoonDate: string;
  /** ISO date string (UTC midnight) of the cycle's following full moon. */
  fullMoonDate: string;
  /** Old Farmer's Almanac name for this cycle, computed once at creation (see FR-18). */
  moonName: string;
  moonNameDescription: string;
}

export interface SeasonCycle {
  id: string;
  type: 'season';
  /** ISO date string (UTC midnight) of the cycle's sabbat. */
  sabbatDate: string;
  /** ISO date string (UTC midnight) of the following sabbat. */
  nextSabbatDate: string;
  /** Wheel of the Year sabbat name for this cycle, computed once at creation (see FR-27). */
  sabbatName: string;
  sabbatDescription: string;
}

export type Cycle = MoonCycle | SeasonCycle;

export interface Intention {
  id: string;
  cycleId: string;
  title: string;
  description?: string;
  createdAt: string;
  status: IntentionStatus;
}

export interface JournalEntry {
  id: string;
  cycleId: string;
  /** Omitted when the entry is a general cycle reflection rather than tied to one intention. */
  intentionId?: string;
  date: string;
  content: string;
  status?: JournalStatus;
}
