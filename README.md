# Literacy Adventure - Early Reading Web App

This is a small, touch-friendly web app designed to help a 4-year-old learn early reading skills using evidence-based practices.

## Tech Stack

- **Framework**: React + TypeScript
- **Build Tool**: Vite
- **Styling**: Simple CSS and CSS modules
- **State Management**: React Hooks (`useState`, `useContext`)
- **Testing**: Vitest, React Testing Library

## Project Structure

- `src/components`: Contains all React components, organized by game or feature.
- `src/data`: Holds all educational content, such as letter definitions, word lists, and stories, in TypeScript files.
- `src/hooks`: Includes custom hooks, like `useProgress` for `localStorage` interaction.
- `src/pages`: Top-level components that correspond to different screens/routes in the app.
- `src/services`: Contains services like the `SpeechService` for text-to-speech.
- `src/styles`: Global and component-specific CSS files.
- `src/utils`: Utility functions that can be shared across the application.

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd literacy-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Development Server

To run the app in development mode, use the following command. This will start a local server, typically on `http://localhost:5173`.

```bash
npm run dev
```

The app will automatically reload if you make changes to the code.

### Running Tests

To run the unit tests, use:

```bash
npm test
```

### Building for Production

To create a production-ready build of the app, run:

```bash
npm run build
```

This will create a `dist` folder in the project root with the optimized, static assets for deployment.

## TODOs for Content

This project uses placeholder art and text-to-speech for audio. To replace them with real assets, look for the following comments in the code:

- `// TODO: Replace with real art asset`: Found in component and data files where an `<svg>` placeholder is used. Replace these with your own image components or `<img>` tags.
- `// TODO: hook up recorded audio here`: Found in the data models. The `SpeechService` can be extended to play pre-recorded audio files instead of using TTS.
