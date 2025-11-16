import React, { useState, useEffect } from 'react';
import GameLayout from '../common/GameLayout';
import { speechService } from '../../services/SpeechService';
import { useAppContext } from '../../hooks/AppContext';
import { Letter } from '../../data/types';
import '../../styles/FindTheLetterBySound.css';

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const FindTheLetterBySoundGame: React.FC = () => {
  const { activeLetters } = useAppContext();
  const [round, setRound] = useState(0);
  const [tiles, setTiles] = useState<Letter[]>([]);
  const [correctLetter, setCorrectLetter] = useState<Letter | null>(null);
  const [feedback, setFeedback] = useState<{ [key: string]: 'correct' | 'incorrect' }>({});

  const setupRound = () => {
    if (activeLetters.length < 3) {
      // Not enough letters to play
      return;
    }
    const shuffled = shuffleArray(activeLetters);
    const correct = shuffled[0];
    const distractors = shuffled.slice(1, 3);
    
    setCorrectLetter(correct);
    setTiles(shuffleArray([correct, ...distractors]));
    setFeedback({});
    speechService.speak(`Find the letter that makes the sound ${correct.sound}`);
  };

  useEffect(() => {
    setupRound();
  }, [round, activeLetters]);

  const handleTileClick = (letter: Letter) => {
    if (feedback[letter.id]) return; // Prevent clicking again

    const isCorrect = letter.id === correctLetter?.id;
    updateGameProgress('2', 'find-letter', isCorrect);

    if (isCorrect) {
      setFeedback({ ...feedback, [letter.id]: 'correct' });
      speechService.speak('You found it!');
      setTimeout(() => {
        setRound(r => r + 1);
      }, 1500);
    } else {
      setFeedback({ ...feedback, [letter.id]: 'incorrect' });
      speechService.speak('Try again.');
      setTimeout(() => {
        setFeedback(prev => {
          const { [letter.id]: _, ...rest } = prev;
          return rest;
        });
      }, 1000);
    }
  };

  if (activeLetters.length < 3) {
    return <div>Not enough active letters to play this game.</div>;
  }

  return (
    <GameLayout onReplayAudio={() => correctLetter && speechService.speak(`Find the letter that makes the sound ${correctLetter.sound}`)}>
      <div className="find-letter-game">
        <p className="prompt">Tap the letter for the sound: <strong>{correctLetter?.sound}</strong></p>
        <div className="letter-tiles-container">
          {tiles.map((letter) => (
            <div
              key={letter.id}
              className={`letter-tile ${feedback[letter.id] || ''}`}
              onClick={() => handleTileClick(letter)}
            >
              {letter.lowercase}
            </div>
          ))}
        </div>
      </div>
    </GameLayout>
  );
};

export default FindTheLetterBySoundGame;
