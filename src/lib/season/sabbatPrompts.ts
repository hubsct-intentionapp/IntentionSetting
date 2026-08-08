export interface SabbatPromptEntry {
  sabbatName: string;
  theme: string;
  journalPrompt: string;
}

/** A short reflective theme + question for each of the 8 sabbats, drawn from its traditional meaning. */
export const SABBAT_PROMPTS: SabbatPromptEntry[] = [
  { sabbatName: 'Imbolc', theme: 'Awaken', journalPrompt: 'What is beginning to stir that you want to nurture?' },
  { sabbatName: 'Ostara', theme: 'Balance & Renewal', journalPrompt: 'What are you planting as the light returns?' },
  { sabbatName: 'Beltane', theme: 'Flourish', journalPrompt: 'What do you want to see come fully alive this season?' },
  { sabbatName: 'Litha', theme: 'Peak Power', journalPrompt: 'What is at its fullest right now? What do you want to celebrate?' },
  { sabbatName: 'Lammas', theme: 'First Harvest', journalPrompt: "What are you harvesting from effort you've already put in?" },
  { sabbatName: 'Mabon', theme: 'Second Harvest & Balance', journalPrompt: 'What are you giving thanks for as the light wanes?' },
  { sabbatName: 'Samhain', theme: 'Release & Remember', journalPrompt: 'What are you releasing, and who or what are you honoring?' },
  { sabbatName: 'Yule', theme: 'Rest & Renewal', journalPrompt: 'What do you want to nurture in the quiet before it grows?' },
];

export function getSabbatPrompt(sabbatName: string): SabbatPromptEntry {
  const entry = SABBAT_PROMPTS.find((candidate) => candidate.sabbatName === sabbatName);
  if (!entry) {
    throw new Error(`No sabbat prompt for: ${sabbatName}`);
  }
  return entry;
}
