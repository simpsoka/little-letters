export interface InitialSoundPair {
  sound: string;
  word1: {
    id: string;
    imageFile: string; // TODO: Replace with real art asset
  };
  word2: {
    id:string;
    imageFile: string; // TODO: Replace with real art asset
  };
}

export const initialSoundPairs: InitialSoundPair[] = [
  { sound: '/m/', word1: { id: 'moon', imageFile: 'images/moon.svg' }, word2: { id: 'mouse', imageFile: 'images/mouse.svg' } },
  { sound: '/s/', word1: { id: 'sun', imageFile: 'images/sun.svg' }, word2: { id: 'sock', imageFile: 'images/sock.svg' } },
  { sound: '/p/', word1: { id: 'pig', imageFile: 'images/pig.svg' }, word2: { id: 'pencil', imageFile: 'images/pencil.svg' } },
  { sound: '/t/', word1: { id: 'turtle', imageFile: 'images/turtle.svg' }, word2: { id: 'table', imageFile: 'images/table.svg' } },
];
