import React, { useState, useEffect } from 'react';
import GameLayout from '../common/GameLayout';
import { speechService } from '../../services/SpeechService';
import { useAppContext } from '../../hooks/AppContext';
import { Word } from '../../data/types';
import PlaceholderSvg from '../common/PlaceholderSvg';
import '../../styles/SoundItOut.css';

const shuffleArray = <T,>(array: T[]): T[] => [...array].sort(() => Math.random() - 0.5);

const SoundItOutGame: React.FC = () => {
  const { activeWords, activeLetters } = useAppContext();
  const [round, setRound] = useState(0);
  const [choices, setChoices] = useState<Word[]>([]);
  const [correctWord, setCorrectWord] = useState<Word | null>(null);
  const [feedback, setFeedback] = useState<{ [key: string]: 'correct' | 'incorrect' }>({});

  const speakSegmented = (word: Word) => {
    const sounds = word.letters
      .map(id => activeLetters.find(l => l.id === id)?.sound)
      .filter(Boolean);
    speechService.speak(sounds.join(' '));
  };

  const setupRound = () => {
    if (activeWords.length < 3) return;

    const shuffled = shuffleArray(activeWords);
    const correct = shuffled[0];
    const distractors = shuffled.slice(1, 3);
    
    setCorrectWord(correct);
    setChoices(shuffleArray([correct, ...distractors]));
    setFeedback({});
    setTimeout(() => speakSegmented(correct), 500);
  };

  useEffect(setupRound, [round, activeWords]);

  const handleCardClick = (word: Word) => {
    if (feedback[word.id]) return;

    const isCorrect = word.id === correctWord?.id;
    updateGameProgress('3', 'sound-it-out', isCorrect);

    if (isCorrect) {
      setFeedback({ [word.id]: 'correct' });
      speechService.speak(word.decodableText);
      setTimeout(() => setRound(r => r + 1), 2000);
    } else {
      setFeedback({ [word.id]: 'incorrect' });
      speechService.speak('Try listening again.');
      setTimeout(() => {
        setFeedback(prev => {
          const { [word.id]: _, ...rest } = prev;
          return rest;
        });
      }, 1500);
    }
  };

  if (activeWords.length < 3) {
    return <div>Not enough active words to play.</div>;
  }

  return (
    <GameLayout onReplayAudio={() => correctWord && speakSegmented(correctWord)}>
      <div className="sound-it-out-game">
        <p className="prompt">Tap the picture that matches the sounds.</p>
        <div className="card-container">
          {choices.map(word => (
            <div
              key={word.id}
              className={`picture-card ${feedback[word.id] || ''}`}
              onClick={() => handleCardClick(word)}
            >
              <PlaceholderSvg />
              <span>{word.decodableText}</span>
            </div>
          ))}
        </div>
      </div>
    </GameLayout>
  );
};

export default SoundItOutGame;
