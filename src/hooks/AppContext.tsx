import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Letter, Word } from '../data/types';
import { letters as initialLetters } from '../data/letters';
import { words as initialWords } from '../data/words';
import { useProgress, ProgressData } from './useProgress';

interface AppState {
  activeLetters: Letter[];
  activeWords: Word[];
  progress: ProgressData;
}

interface AppContextType extends AppState {
  updateGameProgress: (worldId: string, gameId: string, isCorrect: boolean) => void;
  setActiveLetters: React.Dispatch<React.SetStateAction<Letter[]>>;
  setActiveWords: React.Dispatch<React.SetStateAction<Word[]>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeLetters, setActiveLetters] = useState<Letter[]>(initialLetters);
  const [activeWords, setActiveWords] = useState<Word[]>(initialWords);
  const { progress, updateGameProgress } = useProgress();

  const value = {
    activeLetters,
    activeWords,
    progress,
    updateGameProgress,
    setActiveLetters,
    setActiveWords,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
