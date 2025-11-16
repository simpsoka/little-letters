import { RhymingPair } from '../data/rhymes';

export const selectRhymeGameRound = (allPairs: RhymingPair[], currentRound: number) => {
  const pair = allPairs[currentRound % allPairs.length];
  
  const allWords = allPairs.flatMap(p => [p.word1, p.word2]);
  const distractorPool = allWords.filter(w => w.id !== pair.word1.id && w.id !== pair.word2.id);
  const distractor = distractorPool[Math.floor(Math.random() * distractorPool.length)];

  return {
    correctPair: pair,
    distractor: distractor,
  };
};
