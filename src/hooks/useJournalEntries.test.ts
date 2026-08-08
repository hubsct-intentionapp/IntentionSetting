import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useJournalEntries } from './useJournalEntries';

beforeEach(() => {
  localStorage.clear();
});

describe('useJournalEntries', () => {
  it('adds, updates, and removes entries scoped to a cycle', () => {
    const { result } = renderHook(() => useJournalEntries('cycle-1'));

    expect(result.current.entries).toEqual([]);

    act(() => {
      result.current.add({ content: 'Feeling good today.' });
    });
    expect(result.current.entries).toHaveLength(1);
    const id = result.current.entries[0].id;

    act(() => {
      result.current.update(id, { status: 'on-track' });
    });
    expect(result.current.entries[0].status).toBe('on-track');

    act(() => {
      result.current.remove(id);
    });
    expect(result.current.entries).toEqual([]);
  });
});
