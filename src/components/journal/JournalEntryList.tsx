import type { Intention, JournalEntry } from '../../types/models';
import { JournalEntryListItem } from './JournalEntryListItem';
import styles from './JournalEntryList.module.css';

interface JournalEntryListProps {
  entries: JournalEntry[];
  intentions: Intention[];
  onDelete: (id: string) => void;
}

export function JournalEntryList({ entries, intentions, onDelete }: JournalEntryListProps) {
  if (entries.length === 0) {
    return <p className={styles.empty}>No journal entries yet for this cycle.</p>;
  }

  return (
    <ul className={styles.list}>
      {entries.map((entry) => (
        <JournalEntryListItem key={entry.id} entry={entry} intentions={intentions} onDelete={onDelete} />
      ))}
    </ul>
  );
}
