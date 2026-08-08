import { useState } from 'react';
import type { Intention, IntentionStatus } from '../../types/models';
import { Button } from '../common/Button';
import { TextField } from '../common/TextField';
import { TextArea } from '../common/TextArea';
import { StatusBadge } from '../common/StatusBadge';
import { ConfirmDialog } from '../common/ConfirmDialog';
import styles from './IntentionListItem.module.css';

interface IntentionListItemProps {
  intention: Intention;
  onUpdate: (id: string, updates: { title?: string; description?: string; status?: IntentionStatus }) => void;
  onDelete: (id: string) => void;
}

export function IntentionListItem({ intention, onUpdate, onDelete }: IntentionListItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(intention.title);
  const [description, setDescription] = useState(intention.description ?? '');
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  function handleSave() {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    onUpdate(intention.id, { title: trimmedTitle, description: description.trim() || undefined });
    setIsEditing(false);
  }

  function handleCancelEdit() {
    setTitle(intention.title);
    setDescription(intention.description ?? '');
    setIsEditing(false);
  }

  const nextStatus: IntentionStatus = intention.status === 'active' ? 'completed' : 'active';

  return (
    <li className={styles.item}>
      {isEditing ? (
        <div className={styles.editForm}>
          <TextField
            id={`intention-title-${intention.id}`}
            label="Title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <TextArea
            id={`intention-description-${intention.id}`}
            label="Notes"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={2}
          />
          <div className={styles.actions}>
            <Button variant="secondary" type="button" onClick={handleCancelEdit}>
              Cancel
            </Button>
            <Button type="button" onClick={handleSave}>
              Save
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className={styles.header}>
            <p className={styles.title}>{intention.title}</p>
            <StatusBadge status={intention.status} />
          </div>
          {intention.description && <p className={styles.description}>{intention.description}</p>}
          <div className={styles.actions}>
            <Button variant="secondary" type="button" onClick={() => onUpdate(intention.id, { status: nextStatus })}>
              {intention.status === 'active' ? 'Mark complete' : 'Mark active'}
            </Button>
            <Button variant="secondary" type="button" onClick={() => setIsEditing(true)}>
              Edit
            </Button>
            <Button variant="danger" type="button" onClick={() => setConfirmingDelete(true)}>
              Delete
            </Button>
          </div>
        </>
      )}
      <ConfirmDialog
        open={confirmingDelete}
        title="Delete this intention?"
        message="This can't be undone. Journal entries that reference it will be kept as general reflections."
        onConfirm={() => {
          onDelete(intention.id);
          setConfirmingDelete(false);
        }}
        onCancel={() => setConfirmingDelete(false)}
      />
    </li>
  );
}
