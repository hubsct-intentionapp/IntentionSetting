import { useState, type FormEvent } from 'react';
import type { Intention, JournalStatus } from '../../types/models';
import { Button } from '../common/Button';
import { TextArea } from '../common/TextArea';
import styles from './JournalEntryForm.module.css';

interface JournalEntryFormProps {
  intentions: Intention[];
  onSubmit: (input: { content: string; intentionId?: string; status?: JournalStatus }) => void;
}

const STATUS_OPTIONS: { value: JournalStatus | ''; label: string }[] = [
  { value: '', label: 'No status' },
  { value: 'on-track', label: 'On track' },
  { value: 'needs-attention', label: 'Needs attention' },
  { value: 'completed', label: 'Completed' },
];

export function JournalEntryForm({ intentions, onSubmit }: JournalEntryFormProps) {
  const [content, setContent] = useState('');
  const [intentionId, setIntentionId] = useState('');
  const [status, setStatus] = useState<JournalStatus | ''>('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = content.trim();
    if (!trimmed) return;
    onSubmit({ content: trimmed, intentionId: intentionId || undefined, status: status || undefined });
    setContent('');
    setStatus('');
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <TextArea
        id="journal-content"
        label="Journal entry"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="How's it going?"
        rows={3}
        required
      />
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="journal-intention" className={styles.label}>
            Relates to
          </label>
          <select
            id="journal-intention"
            className={styles.select}
            value={intentionId}
            onChange={(event) => setIntentionId(event.target.value)}
          >
            <option value="">General reflection</option>
            {intentions.map((intention) => (
              <option key={intention.id} value={intention.id}>
                {intention.title}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="journal-status" className={styles.label}>
            Status
          </label>
          <select
            id="journal-status"
            className={styles.select}
            value={status}
            onChange={(event) => setStatus(event.target.value as JournalStatus | '')}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <Button type="submit">Add entry</Button>
    </form>
  );
}
