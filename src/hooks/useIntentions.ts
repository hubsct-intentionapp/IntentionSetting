import { useCallback, useState } from 'react';
import {
  createIntention,
  deleteIntention,
  listIntentionsByCycle,
  updateIntention,
} from '../lib/storage/repository';
import type { UpdateIntentionInput } from '../lib/storage/repository';
import type { Intention } from '../types/models';

export function useIntentions(cycleId: string) {
  const [intentions, setIntentions] = useState<Intention[]>(() => listIntentionsByCycle(cycleId));

  const refresh = useCallback(() => {
    setIntentions(listIntentionsByCycle(cycleId));
  }, [cycleId]);

  const add = useCallback(
    (input: { title: string; description?: string }) => {
      createIntention({ ...input, cycleId });
      refresh();
    },
    [cycleId, refresh],
  );

  const update = useCallback(
    (id: string, updates: UpdateIntentionInput) => {
      updateIntention(id, updates);
      refresh();
    },
    [refresh],
  );

  const remove = useCallback(
    (id: string) => {
      deleteIntention(id);
      refresh();
    },
    [refresh],
  );

  return { intentions, add, update, remove };
}
