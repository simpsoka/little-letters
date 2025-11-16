export interface TracingPath {
  [letterId: string]: { x: number; y: number }[];
}

// Coordinates are relative to a 100x100 box
export const tracingPaths: TracingPath = {
  'm': [
    { x: 10, y: 90 }, { x: 10, y: 30 }, { x: 30, y: 10 }, { x: 50, y: 30 },
    { x: 50, y: 90 }, { x: 50, y: 30 }, { x: 70, y: 10 }, { x: 90, y: 30 }, { x: 90, y: 90 }
  ],
  's': [
    { x: 90, y: 20 }, { x: 50, y: 10 }, { x: 20, y: 40 }, { x: 80, y: 60 }, { x: 50, y: 90 }, { x: 10, y: 80 }
  ],
  'a': [
    { x: 50, y: 90 }, { x: 50, y: 50 }, { x: 90, y: 50 }, { x: 90, y: 90 }, { x: 50, y: 90 },
    { x: 10, y: 90 }, { x: 10, y: 50 }, { x: 50, y: 50 }
  ],
  // Add other letter paths as needed
};
