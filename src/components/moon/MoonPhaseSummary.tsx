import { formatDisplayDate } from '../../lib/dates';
import type { MoonPhaseName } from '../../types/models';
import styles from './MoonPhaseSummary.module.css';

interface MoonPhaseSummaryProps {
  phaseName: MoonPhaseName;
  daysRemaining: number;
  newMoonDate: string;
  fullMoonDate: string;
}

export function MoonPhaseSummary({
  phaseName,
  daysRemaining,
  newMoonDate,
  fullMoonDate,
}: MoonPhaseSummaryProps) {
  return (
    <section className={styles.summary} aria-label="Current moon phase">
      <p className={styles.phase}>{phaseName}</p>
      <p className={styles.meta}>
        {daysRemaining} day{daysRemaining === 1 ? '' : 's'} until the next new moon
      </p>
      <dl className={styles.dates}>
        <div className={styles.dateItem}>
          <dt className={styles.dateLabel}>New moon</dt>
          <dd className={styles.dateValue}>{formatDisplayDate(newMoonDate)}</dd>
        </div>
        <div className={styles.dateItem}>
          <dt className={styles.dateLabel}>Full moon</dt>
          <dd className={styles.dateValue}>{formatDisplayDate(fullMoonDate)}</dd>
        </div>
      </dl>
    </section>
  );
}
