import { useState, useEffect, useCallback } from 'react';

export interface GameProgress {
  [gameId: string]: {
    correct: number;
    total: number;
    lastPlayed: string;
  };
}

export interface ProgressData {
  [worldId: string]: GameProgress;
}

const PROGRESS_STORAGE_KEY = 'literacy-app-progress';

export const useProgress = () => {
  const [progress, setProgress] = useState<ProgressData>({});

  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        setProgress(JSON.parse(savedProgress));
      }
    } catch (error) {
      console.error('Failed to load progress from localStorage', error);
    }
  }, []);

  const updateGameProgress = useCallback((worldId: string, gameId: string, isCorrect: boolean) => {
    setProgress(prev => {
      const newProgress = { ...prev };
      if (!newProgress[worldId]) {
        newProgress[worldId] = {};
      }
      if (!newProgress[worldId][gameId]) {
        newProgress[worldId][gameId] = { correct: 0, total: 0, lastPlayed: '' };
      }

      const gameData = newProgress[worldId][gameId];
      gameData.total += 1;
      if (isCorrect) {
        gameData.correct += 1;
      }
      gameData.lastPlayed = new Date().toISOString();

      try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(newProgress));
      } catch (error) {
        console.error('Failed to save progress to localStorage', error);
      }

      return newProgress;
    });
  }, []);

  return { progress, updateGameProgress };
};
