import { renderHook, act } from '@testing-library/react';
import { useProgress } from './useProgress';
import { describe, it, expect, beforeEach } from 'vitest';

describe('useProgress', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should initialize with empty progress', () => {
    const { result } = renderHook(() => useProgress());
    expect(result.current.progress).toEqual({});
  });

  it('should update progress for a game', () => {
    const { result } = renderHook(() => useProgress());

    act(() => {
      result.current.updateGameProgress('1', 'rhyme-match', true);
    });

    expect(result.current.progress['1']['rhyme-match'].correct).toBe(1);
    expect(result.current.progress['1']['rhyme-match'].total).toBe(1);

    act(() => {
      result.current.updateGameProgress('1', 'rhyme-match', false);
    });

    expect(result.current.progress['1']['rhyme-match'].correct).toBe(1);
    expect(result.current.progress['1']['rhyme-match'].total).toBe(2);
  });

  it('should save progress to localStorage', () => {
    const { result } = renderHook(() => useProgress());

    act(() => {
      result.current.updateGameProgress('1', 'rhyme-match', true);
    });

    const savedProgress = JSON.parse(localStorage.getItem('literacy-app-progress') || '{}');
    expect(savedProgress['1']['rhyme-match'].correct).toBe(1);
  });

  it('should load progress from localStorage on initialization', () => {
    const initialProgress = {
      '1': {
        'rhyme-match': {
          correct: 5,
          total: 10,
          lastPlayed: new Date().toISOString(),
        },
      },
    };
    localStorage.setItem('literacy-app-progress', JSON.stringify(initialProgress));

    const { result } = renderHook(() => useProgress());
    expect(result.current.progress['1']['rhyme-match'].correct).toBe(5);
    expect(result.current.progress['1']['rhyme-match'].total).toBe(10);
  });
});
