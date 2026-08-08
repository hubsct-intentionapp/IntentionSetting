import type { MoonPhaseName } from '../../types/models';

export interface PhasePromptEntry {
  phaseName: MoonPhaseName;
  theme: string;
  journalPrompt: string;
  /** Only set for New Moon — the traditional point in the cycle for setting new intentions. */
  intentionPrompt?: string;
}

/**
 * A short reflective theme + question for each of the 8 named phases, drawn from common
 * lunar-journaling practice (new moon = set intentions, waxing = build, full = culminate,
 * waning = release). Surfaced as a PromptCard above the moon Intentions/Journal sections.
 */
export const MOON_PHASE_PROMPTS: PhasePromptEntry[] = [
  {
    phaseName: 'New Moon',
    theme: 'Set Intentions',
    journalPrompt: 'What feels like a fresh start as this cycle begins?',
    intentionPrompt: 'What do you want to call in for this cycle?',
  },
  {
    phaseName: 'Waxing Crescent',
    theme: 'Take Root',
    journalPrompt: 'What small step moves your intention forward today?',
  },
  {
    phaseName: 'First Quarter',
    theme: 'Meet the Challenge',
    journalPrompt: 'What obstacle is testing your commitment right now, and how are you responding?',
  },
  {
    phaseName: 'Waxing Gibbous',
    theme: 'Refine',
    journalPrompt: 'What needs adjusting as your intention gathers momentum?',
  },
  {
    phaseName: 'Full Moon',
    theme: 'Illuminate',
    journalPrompt: 'What has come into focus or fruition? What are you grateful for?',
  },
  {
    phaseName: 'Waning Gibbous',
    theme: 'Reflect',
    journalPrompt: 'What have you learned so far this cycle?',
  },
  {
    phaseName: 'Last Quarter',
    theme: 'Release',
    journalPrompt: "What are you ready to let go of that isn't serving your intention?",
  },
  {
    phaseName: 'Waning Crescent',
    theme: 'Rest & Surrender',
    journalPrompt: 'What do you need to fully release before the next new moon?',
  },
];

export function getMoonPhasePrompt(phaseName: MoonPhaseName): PhasePromptEntry {
  const entry = MOON_PHASE_PROMPTS.find((candidate) => candidate.phaseName === phaseName);
  if (!entry) {
    throw new Error(`No phase prompt for: ${phaseName}`);
  }
  return entry;
}
