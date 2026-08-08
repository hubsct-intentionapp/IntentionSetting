import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useIntentions } from './useIntentions';

beforeEach(() => {
  localStorage.clear();
});

describe('useIntentions', () => {
  it('adds, updates, and removes intentions scoped to a cycle', () => {
    const { result } = renderHook(() => useIntentions('cycle-1'));

    expect(result.current.intentions).toEqual([]);

    act(() => {
      result.current.add({ title: 'Rest more' });
    });
    expect(result.current.intentions).toHaveLength(1);
    const id = result.current.intentions[0].id;

    act(() => {
      result.current.update(id, { status: 'completed' });
    });
    expect(result.current.intentions[0].status).toBe('completed');

    act(() => {
      result.current.remove(id);
    });
    expect(result.current.intentions).toEqual([]);
  });
});
