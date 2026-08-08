import { CycleArchiveDetail } from './CycleArchiveDetail';
import { Button } from '../common/Button';
import type { Cycle } from '../../types/models';
import styles from './CycleSummary.module.css';

interface CycleSummaryProps {
  cycle: Cycle;
  onDismiss: () => void;
}

/** Dismissible banner shown when a new cycle has just started, summarizing the one that just ended (FR-13). */
export function CycleSummary({ cycle, onDismiss }: CycleSummaryProps) {
  return (
    <section className={styles.banner} aria-label="Summary of your last cycle">
      <div className={styles.header}>
        <p className={styles.eyebrow}>A new cycle has begun — here&rsquo;s how your last one went</p>
        <Button variant="secondary" type="button" onClick={onDismiss}>
          Dismiss
        </Button>
      </div>
      <CycleArchiveDetail cycle={cycle} />
    </section>
  );
}
