import type { IntentionStatus, JournalStatus } from '../../types/models';
import styles from './StatusBadge.module.css';

type Status = IntentionStatus | JournalStatus;

const LABELS: Record<Status, string> = {
  active: 'Active',
  completed: 'Completed',
  abandoned: 'Abandoned',
  'on-track': 'On track',
  'needs-attention': 'Needs attention',
};

interface StatusBadgeProps {
  status: Status;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`${styles.badge} ${styles[status]}`}>{LABELS[status]}</span>;
}
