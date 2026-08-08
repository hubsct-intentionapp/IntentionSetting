import { useState } from 'react';
import { useCurrentCycle } from '../hooks/useCurrentCycle';
import { useCurrentSeasonCycle } from '../hooks/useCurrentSeasonCycle';
import { useIntentions } from '../hooks/useIntentions';
import { useJournalEntries } from '../hooks/useJournalEntries';
import { listCycles } from '../lib/storage/repository';
import { MoonPhaseIllustration } from '../components/moon/MoonPhaseIllustration';
import { MoonPhaseSummary } from '../components/moon/MoonPhaseSummary';
import { MoonNameCard } from '../components/moon/MoonNameCard';
import { SeasonWheelIllustration } from '../components/season/SeasonWheelIllustration';
import { SabbatSummary } from '../components/season/SabbatSummary';
import { SabbatNameCard } from '../components/season/SabbatNameCard';
import { CycleSummary } from '../components/cycle/CycleSummary';
import { PromptCard } from '../components/common/PromptCard';
import { IntentionForm } from '../components/intentions/IntentionForm';
import { IntentionList } from '../components/intentions/IntentionList';
import { JournalEntryForm } from '../components/journal/JournalEntryForm';
import { JournalEntryList } from '../components/journal/JournalEntryList';
import { getMoonPhasePrompt } from '../lib/moon/phasePrompts';
import { getSabbatPrompt } from '../lib/season/sabbatPrompts';
import type { MoonCycle, SeasonCycle } from '../types/models';
import styles from './HomePage.module.css';

export function HomePage() {
  const { cycle, isNewlyCreated, phaseName, phaseFraction, daysRemaining } = useCurrentCycle();
  const phasePrompt = getMoonPhasePrompt(phaseName);
  const { intentions, add, update, remove } = useIntentions(cycle.id);
  const { entries, add: addEntry, remove: removeEntry } = useJournalEntries(cycle.id);
  const [summaryDismissed, setSummaryDismissed] = useState(false);

  const {
    cycle: seasonCycle,
    isNewlyCreated: isSeasonNewlyCreated,
    daysRemaining: seasonDaysRemaining,
  } = useCurrentSeasonCycle();
  const {
    intentions: seasonIntentions,
    add: addSeasonIntention,
    update: updateSeasonIntention,
    remove: removeSeasonIntention,
  } = useIntentions(seasonCycle.id);
  const {
    entries: seasonEntries,
    add: addSeasonEntry,
    remove: removeSeasonEntry,
  } = useJournalEntries(seasonCycle.id);
  const [seasonSummaryDismissed, setSeasonSummaryDismissed] = useState(false);
  const seasonPrompt = getSabbatPrompt(seasonCycle.sabbatName);

  const previousCycle =
    isNewlyCreated && !summaryDismissed
      ? (listCycles().filter((candidate): candidate is MoonCycle => candidate.type === 'moon' && candidate.id !== cycle.id)
          .sort((a, b) => b.newMoonDate.localeCompare(a.newMoonDate))[0])
      : undefined;

  const previousSeasonCycle =
    isSeasonNewlyCreated && !seasonSummaryDismissed
      ? (listCycles().filter(
          (candidate): candidate is SeasonCycle => candidate.type === 'season' && candidate.id !== seasonCycle.id,
        ).sort((a, b) => b.sabbatDate.localeCompare(a.sabbatDate))[0])
      : undefined;

  return (
    <div className={styles.panels}>
      <div className={styles.panel}>
        {previousCycle && <CycleSummary cycle={previousCycle} onDismiss={() => setSummaryDismissed(true)} />}

        <MoonPhaseIllustration phaseFraction={phaseFraction} />
        <MoonPhaseSummary
          phaseName={phaseName}
          daysRemaining={daysRemaining}
          newMoonDate={cycle.newMoonDate}
          fullMoonDate={cycle.fullMoonDate}
        />
        <MoonNameCard moonName={cycle.moonName} moonNameDescription={cycle.moonNameDescription} />

        <section aria-labelledby="intentions-heading">
          <h2 id="intentions-heading">Intentions</h2>
          {phasePrompt.intentionPrompt && (
            <PromptCard label="New moon" theme={phasePrompt.theme} prompt={phasePrompt.intentionPrompt} />
          )}
          <IntentionForm onSubmit={add} />
          <IntentionList intentions={intentions} onUpdate={update} onDelete={remove} />
        </section>

        <section aria-labelledby="journal-heading">
          <h2 id="journal-heading">Journal</h2>
          <PromptCard label="This phase" theme={phasePrompt.theme} prompt={phasePrompt.journalPrompt} />
          <JournalEntryForm intentions={intentions} onSubmit={addEntry} />
          <JournalEntryList entries={entries} intentions={intentions} onDelete={removeEntry} />
        </section>
      </div>

      <div className={styles.panel}>
        {previousSeasonCycle && (
          <CycleSummary cycle={previousSeasonCycle} onDismiss={() => setSeasonSummaryDismissed(true)} />
        )}

        <SeasonWheelIllustration currentSabbatName={seasonCycle.sabbatName} />
        <SabbatSummary
          sabbatName={seasonCycle.sabbatName}
          daysRemaining={seasonDaysRemaining}
          sabbatDate={seasonCycle.sabbatDate}
          nextSabbatDate={seasonCycle.nextSabbatDate}
        />
        <SabbatNameCard sabbatName={seasonCycle.sabbatName} sabbatDescription={seasonCycle.sabbatDescription} />

        <section aria-labelledby="season-intentions-heading">
          <h2 id="season-intentions-heading">Season intentions</h2>
          <IntentionForm onSubmit={addSeasonIntention} />
          <IntentionList intentions={seasonIntentions} onUpdate={updateSeasonIntention} onDelete={removeSeasonIntention} />
        </section>

        <section aria-labelledby="season-journal-heading">
          <h2 id="season-journal-heading">Season journal</h2>
          <PromptCard label="This season" theme={seasonPrompt.theme} prompt={seasonPrompt.journalPrompt} />
          <JournalEntryForm intentions={seasonIntentions} onSubmit={addSeasonEntry} />
          <JournalEntryList entries={seasonEntries} intentions={seasonIntentions} onDelete={removeSeasonEntry} />
        </section>
      </div>
    </div>
  );
}
