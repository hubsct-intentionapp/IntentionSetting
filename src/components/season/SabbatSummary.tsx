import { formatDisplayDate } from '../../lib/dates';
import styles from './SabbatSummary.module.css';

interface SabbatSummaryProps {
  sabbatName: string;
  daysRemaining: number;
  sabbatDate: string;
  nextSabbatDate: string;
}

export function SabbatSummary({ sabbatName, daysRemaining, sabbatDate, nextSabbatDate }: SabbatSummaryProps) {
  return (
    <section className={styles.summary} aria-label="Current season">
      <p className={styles.season}>{sabbatName}</p>
      <p className={styles.meta}>
        {daysRemaining} day{daysRemaining === 1 ? '' : 's'} until the next sabbat
      </p>
      <dl className={styles.dates}>
        <div className={styles.dateItem}>
          <dt className={styles.dateLabel}>Sabbat</dt>
          <dd className={styles.dateValue}>{formatDisplayDate(sabbatDate)}</dd>
        </div>
        <div className={styles.dateItem}>
          <dt className={styles.dateLabel}>Next sabbat</dt>
          <dd className={styles.dateValue}>{formatDisplayDate(nextSabbatDate)}</dd>
        </div>
      </dl>
    </section>
  );
}
