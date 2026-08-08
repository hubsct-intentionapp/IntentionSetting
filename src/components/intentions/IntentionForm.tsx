import { useState, type FormEvent } from 'react';
import { Button } from '../common/Button';
import { TextField } from '../common/TextField';
import { TextArea } from '../common/TextArea';
import styles from './IntentionForm.module.css';

interface IntentionFormProps {
  onSubmit: (input: { title: string; description?: string }) => void;
}

export function IntentionForm({ onSubmit }: IntentionFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    onSubmit({ title: trimmedTitle, description: description.trim() || undefined });
    setTitle('');
    setDescription('');
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <TextField
        id="intention-title"
        label="New intention"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="What do you want to focus on this cycle?"
        required
      />
      <TextArea
        id="intention-description"
        label="Notes (optional)"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        rows={2}
      />
      <Button type="submit">Add intention</Button>
    </form>
  );
}
