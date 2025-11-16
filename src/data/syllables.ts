export interface SyllableWord {
  id: string;
  syllables: number;
  imageFile: string; // TODO: Replace with real art asset
}

export const syllableWords: SyllableWord[] = [
  { id: 'cat', syllables: 1, imageFile: 'images/cat.svg' },
  { id: 'apple', syllables: 2, imageFile: 'images/apple.svg' },
  { id: 'banana', syllables: 3, imageFile: 'images/banana.svg' },
  { id: 'helicopter', syllables: 4, imageFile: 'images/helicopter.svg' },
  { id: 'dog', syllables: 1, imageFile: 'images/dog.svg' },
  { id: 'elephant', syllables: 3, imageFile: 'images/elephant.svg' },
  { id: 'turtle', syllables: 2, imageFile: 'images/turtle.svg' },
];
