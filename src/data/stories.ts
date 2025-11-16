import { Story } from './types';

export const stories: Story[] = [
  {
    id: 'story-1',
    title: 'A Mat',
    pages: [
      {
        pageNumber: 1,
        imageFile: 'images/cat-on-mat.svg', // TODO: Replace with real art asset
        sentence: 'A cat sat on a mat.',
        comprehensionQuestion: {
          questionText: 'Who sat on the mat?',
          options: [
            { imageFile: 'images/cat.svg', isCorrect: true }, // TODO: Replace with real art asset
            { imageFile: 'images/pig.svg', isCorrect: false },  // TODO: Replace with real art asset
          ],
        },
      },
      {
        pageNumber: 2,
        imageFile: 'images/pig-with-pin.svg', // TODO: Replace with real art asset
        sentence: 'A pig has a pin.',
      },
      {
        pageNumber: 3,
        imageFile: 'images/map.svg', // TODO: Replace with real art asset
        sentence: 'It is a map.',
      },
    ],
  },
];
