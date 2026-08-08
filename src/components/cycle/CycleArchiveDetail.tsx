import { formatDisplayDate, formatDisplayDateTime } from '../../lib/dates';
import { listIntentionsByCycle, listJournalEntriesByCycle } from '../../lib/storage/repository';
import { StatusBadge } from '../common/StatusBadge';
import type { Cycle } from '../../types/models';
import styles from './CycleArchiveDetail.module.css';

interface CycleArchiveDetailProps {
  cycle: Cycle;
}

/** Read-only view of a past cycle's intentions and journal entries (FR-9, FR-14). */
export function CycleArchiveDetail({ cycle }: CycleArchiveDetailProps) {
  const intentions = listIntentionsByCycle(cycle.id);
  const entries = listJournalEntriesByCycle(cycle.id);

  return (
    <div className={styles.detail}>
      {cycle.type === 'moon' ? (
        <>
          <h3 className={styles.moonName}>{cycle.moonName}</h3>
          <p className={styles.dates}>
            New moon {formatDisplayDate(cycle.newMoonDate)} · Full moon {formatDisplayDate(cycle.fullMoonDate)}
          </p>
        </>
      ) : (
        <>
          <h3 className={styles.moonName}>{cycle.sabbatName}</h3>
          <p className={styles.dates}>
            Sabbat {formatDisplayDate(cycle.sabbatDate)} · Next sabbat {formatDisplayDate(cycle.nextSabbatDate)}
          </p>
        </>
      )}

      <h4 className={styles.sectionHeading}>Intentions</h4>
      {intentions.length === 0 ? (
        <p className={styles.empty}>No intentions were recorded for this cycle.</p>
      ) : (
        <ul className={styles.list}>
          {intentions.map((intention) => (
            <li key={intention.id} className={styles.item}>
              <div className={styles.itemHeader}>
                <p className={styles.itemTitle}>{intention.title}</p>
                <StatusBadge status={intention.status} />
              </div>
              {intention.description && <p className={styles.itemBody}>{intention.description}</p>}
            </li>
          ))}
        </ul>
      )}

      <h4 className={styles.sectionHeading}>Journal entries</h4>
      {entries.length === 0 ? (
        <p className={styles.empty}>No journal entries were recorded for this cycle.</p>
      ) : (
        <ul className={styles.list}>
          {entries.map((entry) => {
            const related = intentions.find((intention) => intention.id === entry.intentionId);
            return (
              <li key={entry.id} className={styles.item}>
                <div className={styles.itemHeader}>
                  <span className={styles.itemDate}>{formatDisplayDateTime(entry.date)}</span>
                  {entry.status && <StatusBadge status={entry.status} />}
                </div>
                <p className={styles.related}>{related ? related.title : 'General reflection'}</p>
                <p className={styles.itemBody}>{entry.content}</p>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
