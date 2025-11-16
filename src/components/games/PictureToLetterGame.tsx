import React, { useState, useEffect } from 'react';
import GameLayout from '../common/GameLayout';
import { speechService } from '../../services/SpeechService';
import { useAppContext } from '../../hooks/AppContext';
import { Letter } from '../../data/types';
import PlaceholderSvg from '../common/PlaceholderSvg';
import '../../styles/PictureToLetter.css';
import '../../styles/FindTheLetterBySound.css'; // Reusing letter-tile styles

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const PictureToLetterGame: React.FC = () => {
  const { activeLetters } = useAppContext();
  const [round, setRound] = useState(0);
  const [choices, setChoices] = useState<Letter[]>([]);
  const [correctLetter, setCorrectLetter] = useState<Letter | null>(null);
  const [feedback, setFeedback] = useState<{ [key: string]: 'correct' | 'incorrect' }>({});

  const setupRound = () => {
    if (activeLetters.length < 3) return;
    
    const shuffled = shuffleArray(activeLetters);
    const correct = shuffled[0];
    const distractors = shuffled.slice(1, 3);
    
    setCorrectLetter(correct);
    setChoices(shuffleArray([correct, ...distractors]));
    setFeedback({});
    speechService.speak(`What's the first sound in ${correct.keyPicture.name}?`);
  };

  useEffect(() => {
    setupRound();
  }, [round, activeLetters]);

  const handleChoiceClick = (letter: Letter) => {
    if (feedback[letter.id]) return;

    const isCorrect = letter.id === correctLetter?.id;
    updateGameProgress('2', 'picture-to-letter', isCorrect);

    if (isCorrect) {
      setFeedback({ [letter.id]: 'correct' });
      speechService.speak('Yes, that is correct!');
      setTimeout(() => setRound(r => r + 1), 1500);
    } else {
      setFeedback({ [letter.id]: 'incorrect' });
      speechService.speak('That is not the first sound.');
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
    <GameLayout onReplayAudio={() => correctLetter && speechService.speak(`What's the first sound in ${correctLetter.keyPicture.name}?`)}>
      <div className="picture-to-letter-game">
        <p className="prompt">What's the first sound in <strong>{correctLetter?.keyPicture.name}</strong>?</p>
        <div className="picture-container">
          <PlaceholderSvg />
          <span>{correctLetter?.keyPicture.name}</span>
        </div>
        <div className="letter-tiles-container">
          {choices.map((letter) => (
            <div
              key={letter.id}
              className={`letter-tile ${feedback[letter.id] || ''}`}
              onClick={() => handleChoiceClick(letter)}
            >
              {letter.lowercase}
            </div>
          ))}
        </div>
      </div>
    </GameLayout>
  );
};

export default PictureToLetterGame;
