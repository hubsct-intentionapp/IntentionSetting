import { useCallback, useState } from 'react';
import {
  createJournalEntry,
  deleteJournalEntry,
  listJournalEntriesByCycle,
  updateJournalEntry,
} from '../lib/storage/repository';
import type { CreateJournalEntryInput, UpdateJournalEntryInput } from '../lib/storage/repository';
import type { JournalEntry } from '../types/models';

export function useJournalEntries(cycleId: string) {
  const [entries, setEntries] = useState<JournalEntry[]>(() => listJournalEntriesByCycle(cycleId));

  const refresh = useCallback(() => {
    setEntries(listJournalEntriesByCycle(cycleId));
  }, [cycleId]);

  const add = useCallback(
    (input: Omit<CreateJournalEntryInput, 'cycleId'>) => {
      createJournalEntry({ ...input, cycleId });
      refresh();
    },
    [cycleId, refresh],
  );

  const update = useCallback(
    (id: string, updates: UpdateJournalEntryInput) => {
      updateJournalEntry(id, updates);
      refresh();
    },
    [refresh],
  );

  const remove = useCallback(
    (id: string) => {
      deleteJournalEntry(id);
      refresh();
    },
    [refresh],
  );

  return { entries, add, update, remove };
}
