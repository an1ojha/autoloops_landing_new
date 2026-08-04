import { act, renderHook } from '@testing-library/react';
import { reducer, toast, useToast } from './use-toast';

const makeToast = (id, props = {}) => ({ id, title: `toast-${id}`, open: true, ...props });

describe('toast reducer', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('adds a toast to the front of the list', () => {
    const state = reducer({ toasts: [] }, { type: 'ADD_TOAST', toast: makeToast('r1') });
    expect(state.toasts).toEqual([makeToast('r1')]);
  });

  it('caps the list at the toast limit of one', () => {
    const state = reducer({ toasts: [makeToast('r1')] }, { type: 'ADD_TOAST', toast: makeToast('r2') });
    expect(state.toasts).toHaveLength(1);
    expect(state.toasts[0].id).toBe('r2');
  });

  it('merges updates into the matching toast only', () => {
    const state = reducer(
      { toasts: [makeToast('r1'), makeToast('r2')] },
      { type: 'UPDATE_TOAST', toast: { id: 'r2', title: 'updated' } }
    );
    expect(state.toasts[0].title).toBe('toast-r1');
    expect(state.toasts[1]).toMatchObject({ id: 'r2', title: 'updated', open: true });
  });

  it('leaves state unchanged when updating an unknown id', () => {
    const initial = { toasts: [makeToast('r1')] };
    const state = reducer(initial, { type: 'UPDATE_TOAST', toast: { id: 'nope', title: 'x' } });
    expect(state.toasts).toEqual(initial.toasts);
  });

  it('closes only the dismissed toast', () => {
    const state = reducer(
      { toasts: [makeToast('r1'), makeToast('r2')] },
      { type: 'DISMISS_TOAST', toastId: 'r1' }
    );
    expect(state.toasts[0].open).toBe(false);
    expect(state.toasts[1].open).toBe(true);
  });

  it('closes every toast when no id is given', () => {
    const state = reducer(
      { toasts: [makeToast('r1'), makeToast('r2')] },
      { type: 'DISMISS_TOAST', toastId: undefined }
    );
    expect(state.toasts.map((t) => t.open)).toEqual([false, false]);
  });

  it('removes a single toast by id', () => {
    const state = reducer(
      { toasts: [makeToast('r1'), makeToast('r2')] },
      { type: 'REMOVE_TOAST', toastId: 'r1' }
    );
    expect(state.toasts.map((t) => t.id)).toEqual(['r2']);
  });

  it('removes all toasts when no id is given', () => {
    const state = reducer(
      { toasts: [makeToast('r1'), makeToast('r2')] },
      { type: 'REMOVE_TOAST', toastId: undefined }
    );
    expect(state.toasts).toEqual([]);
  });

  it('does not mutate the previous state', () => {
    const initial = { toasts: [makeToast('r1')] };
    reducer(initial, { type: 'ADD_TOAST', toast: makeToast('r2') });
    expect(initial.toasts).toEqual([makeToast('r1')]);
  });
});

describe('useToast', () => {
  // The toast store is module-level state shared across tests, so drain it after each.
  const drainToasts = () => {
    const { result, unmount } = renderHook(() => useToast());
    act(() => result.current.dismiss());
    act(() => jest.runOnlyPendingTimers());
    unmount();
  };

  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    drainToasts();
    jest.useRealTimers();
  });

  it('starts with no toasts', () => {
    const { result } = renderHook(() => useToast());
    expect(result.current.toasts).toEqual([]);
  });

  it('exposes an added toast as open with a generated id', () => {
    const { result } = renderHook(() => useToast());

    act(() => {
      toast({ title: 'hello' });
    });

    expect(result.current.toasts).toHaveLength(1);
    expect(result.current.toasts[0]).toMatchObject({ title: 'hello', open: true });
    expect(result.current.toasts[0].id).toBeTruthy();
  });

  it('keeps only the most recent toast', () => {
    const { result } = renderHook(() => useToast());

    act(() => {
      toast({ title: 'first' });
      toast({ title: 'second' });
    });

    expect(result.current.toasts).toHaveLength(1);
    expect(result.current.toasts[0].title).toBe('second');
  });

  it('updates a toast through the returned update handle', () => {
    const { result } = renderHook(() => useToast());
    let handle;

    act(() => {
      handle = toast({ title: 'before' });
    });
    act(() => {
      handle.update({ title: 'after' });
    });

    expect(result.current.toasts[0].title).toBe('after');
  });

  it('closes then removes a toast after the remove delay', () => {
    const { result } = renderHook(() => useToast());
    let handle;

    act(() => {
      handle = toast({ title: 'bye' });
    });
    act(() => {
      handle.dismiss();
    });

    expect(result.current.toasts[0].open).toBe(false);

    act(() => {
      jest.runOnlyPendingTimers();
    });

    expect(result.current.toasts).toEqual([]);
  });

  it('dismisses via onOpenChange(false)', () => {
    const { result } = renderHook(() => useToast());

    act(() => {
      toast({ title: 'controlled' });
    });
    act(() => {
      result.current.toasts[0].onOpenChange(false);
    });

    expect(result.current.toasts[0].open).toBe(false);
  });

  it('dismisses all toasts through the hook dismiss helper', () => {
    const { result } = renderHook(() => useToast());

    act(() => {
      toast({ title: 'a' });
    });
    act(() => {
      result.current.dismiss();
    });

    expect(result.current.toasts[0].open).toBe(false);
  });

  it('stops updating after unmount', () => {
    const { result, unmount } = renderHook(() => useToast());
    unmount();

    act(() => {
      toast({ title: 'ignored' });
    });

    expect(result.current.toasts).toEqual([]);
  });
});
