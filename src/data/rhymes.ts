export interface RhymingPair {
  word1: {
    id: string;
    imageFile: string; // TODO: Replace with real art asset
  };
  word2: {
    id: string;
    imageFile: string; // TODO: Replace with real art asset
  };
}

export const rhymingPairs: RhymingPair[] = [
  { word1: { id: 'cat', imageFile: 'images/cat.svg' }, word2: { id: 'hat', imageFile: 'images/hat.svg' } },
  { word1: { id: 'dog', imageFile: 'images/dog.svg' }, word2: { id: 'log', imageFile: 'images/log.svg' } },
  { word1: { id: 'sun', imageFile: 'images/sun.svg' }, word2: { id: 'run', imageFile: 'images/run.svg' } },
  { word1: { id: 'pig', imageFile: 'images/pig.svg' }, word2: { id: 'wig', imageFile: 'images/wig.svg' } },
  { word1: { id: 'bug', imageFile: 'images/bug.svg' }, word2: { id: 'rug', imageFile: 'images/rug.svg' } },
];
