import { useState } from 'react';
import type { Intention, JournalEntry } from '../../types/models';
import { formatDisplayDateTime } from '../../lib/dates';
import { Button } from '../common/Button';
import { StatusBadge } from '../common/StatusBadge';
import { ConfirmDialog } from '../common/ConfirmDialog';
import styles from './JournalEntryListItem.module.css';

interface JournalEntryListItemProps {
  entry: JournalEntry;
  intentions: Intention[];
  onDelete: (id: string) => void;
}

export function JournalEntryListItem({ entry, intentions, onDelete }: JournalEntryListItemProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const relatedIntention = intentions.find((intention) => intention.id === entry.intentionId);

  return (
    <li className={styles.item}>
      <div className={styles.header}>
        <span className={styles.date}>{formatDisplayDateTime(entry.date)}</span>
        {entry.status && <StatusBadge status={entry.status} />}
      </div>
      <p className={styles.related}>{relatedIntention ? relatedIntention.title : 'General reflection'}</p>
      <p className={styles.content}>{entry.content}</p>
      <div className={styles.actions}>
        <Button variant="danger" type="button" onClick={() => setConfirmingDelete(true)}>
          Delete
        </Button>
      </div>
      <ConfirmDialog
        open={confirmingDelete}
        title="Delete this journal entry?"
        message="This can't be undone."
        onConfirm={() => {
          onDelete(entry.id);
          setConfirmingDelete(false);
        }}
        onCancel={() => setConfirmingDelete(false)}
      />
    </li>
  );
}
