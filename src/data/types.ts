export interface Letter {
  id: string;
  lowercase: string;
  sound: string;
  audioFile?: string; // Optional: for later use
  keyPicture: {
    name: string;
    imageFile: string; // Placeholder for image path
  };
}

export interface Word {
  id: string;
  decodableText: string;
  letters: string[]; // Array of letter IDs
  imageFile?: string; // Optional placeholder for image path
  audioFile?: string; // Optional: for later use
}

export interface StoryPage {
  pageNumber: number;
  imageFile: string; // Placeholder for image path
  sentence: string;
  comprehensionQuestion?: {
    questionText: string;
    options: { imageFile: string; isCorrect: boolean }[];
  };
}

export interface Story {
  id: string;
  title: string;
  pages: StoryPage[];
}
