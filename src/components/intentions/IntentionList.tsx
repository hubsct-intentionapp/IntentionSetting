import type { Intention, IntentionStatus } from '../../types/models';
import { IntentionListItem } from './IntentionListItem';
import styles from './IntentionList.module.css';

interface IntentionListProps {
  intentions: Intention[];
  onUpdate: (id: string, updates: { title?: string; description?: string; status?: IntentionStatus }) => void;
  onDelete: (id: string) => void;
}

export function IntentionList({ intentions, onUpdate, onDelete }: IntentionListProps) {
  if (intentions.length === 0) {
    return <p className={styles.empty}>No intentions yet for this cycle.</p>;
  }

  return (
    <ul className={styles.list}>
      {intentions.map((intention) => (
        <IntentionListItem key={intention.id} intention={intention} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </ul>
  );
}
