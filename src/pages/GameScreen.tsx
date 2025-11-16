import React from 'react';
import { useParams } from 'react-router-dom';
import RhymeMatchGame from '../components/games/RhymeMatchGame';
import SoundDetectiveGame from '../components/games/SoundDetectiveGame';
import SyllableTapGame from '../components/games/SyllableTapGame';
import FindTheLetterBySoundGame from '../components/games/FindTheLetterBySoundGame';
import PictureToLetterGame from '../components/games/PictureToLetterGame';
import LetterTracingGame from '../components/games/LetterTracingGame';
import BuildTheWordGame from '../components/games/BuildTheWordGame';
import SoundItOutGame from '../components/games/SoundItOutGame';
import StoryViewer from '../components/games/StoryViewer';
// Other game components will be imported here

const GameScreen: React.FC = () => {
  const { worldId, gameId } = useParams<{ worldId: string, gameId: string }>();

  const renderGame = () => {
    if (worldId === '4') {
      return <StoryViewer />;
    }

    switch (gameId) {
      case 'rhyme-match':
        return <RhymeMatchGame />;
      case 'sound-detective':
        return <SoundDetectiveGame />;
      case 'syllable-tap':
        return <SyllableTapGame />;
      case 'find-letter':
        return <FindTheLetterBySoundGame />;
      case 'picture-to-letter':
        return <PictureToLetterGame />;
      case 'letter-tracing':
        return <LetterTracingGame />;
      case 'build-word':
        return <BuildTheWordGame />;
      case 'sound-it-out':
        return <SoundItOutGame />;
      // Cases for other games will be added here
      default:
        return <div>Game not found</div>;
    }
  };

  return (
    <div>
      {renderGame()}
    </div>
  );
};

export default GameScreen;
