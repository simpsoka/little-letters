import { describe, it, expect } from 'vitest';
import { selectRhymeGameRound } from './gameUtils';
import { rhymingPairs } from '../data/rhymes';

describe('selectRhymeGameRound', () => {
  it('should select a correct pair and a distractor', () => {
    const round = 0;
    const { correctPair, distractor } = selectRhymeGameRound(rhymingPairs, round);

    expect(correctPair).toBeDefined();
    expect(distractor).toBeDefined();
  });

  it('should ensure the distractor is not part of the correct pair', () => {
    for (let i = 0; i < rhymingPairs.length; i++) {
      const { correctPair, distractor } = selectRhymeGameRound(rhymingPairs, i);
      expect(distractor.id).not.toBe(correctPair.word1.id);
      expect(distractor.id).not.toBe(correctPair.word2.id);
    }
  });

  it('should cycle through all pairs as rounds increase', () => {
    const pairForRound0 = selectRhymeGameRound(rhymingPairs, 0).correctPair;
    const pairForRound5 = selectRhymeGameRound(rhymingPairs, 5).correctPair;
    expect(pairForRound0).toEqual(pairForRound5);
  });
});
