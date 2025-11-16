import React, { useState, useEffect } from 'react';
import GameLayout from '../common/GameLayout';
import { speechService } from '../../services/SpeechService';
import { useAppContext } from '../../hooks/AppContext';
import { initialSoundPairs } from '../../data/initialSounds';
import PlaceholderSvg from '../common/PlaceholderSvg';
import '../../styles/SoundDetective.css';

// A simple shuffle function
const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const SoundDetectiveGame: React.FC = () => {
  const { updateGameProgress } = useAppContext();
  const [round, setRound] = useState(0);
  const [cards, setCards] = useState<{ id: string; image: string; isMatching: boolean }[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | ''>('');

  const setupRound = () => {
    const pair = initialSoundPairs[round % initialSoundPairs.length];
    const allWords = initialSoundPairs.flatMap(p => [p.word1, p.word2]);
    const distractorPool = allWords.filter(w => w.id !== pair.word1.id && w.id !== pair.word2.id);
    const distractor = distractorPool[Math.floor(Math.random() * distractorPool.length)];

    const newCards = [
      { id: pair.word1.id, image: pair.word1.imageFile, isMatching: true },
      { id: pair.word2.id, image: pair.word2.imageFile, isMatching: true },
      { id: distractor.id, image: distractor.imageFile, isMatching: false },
    ];
    setCards(shuffleArray(newCards));
    setSelected([]);
    setFeedback('');
    speechService.speak('Which two start with the same sound?');
  };

  useEffect(() => {
    setupRound();
  }, [round]);

  const handleCardClick = (cardId: string) => {
    if (selected.length === 2 || feedback) return;

    const newSelected = [...selected, cardId];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      const isCorrect = cards.filter(c => newSelected.includes(c.id)).every(c => c.isMatching);
      updateGameProgress('1', 'sound-detective', isCorrect);
      if (isCorrect) {
        setFeedback('correct');
        speechService.speak('That is correct!');
        setTimeout(() => {
          setRound(r => r + 1);
        }, 2000);
      } else {
        setFeedback('incorrect');
        speechService.speak('Not quite, try again.');
        setTimeout(() => {
          setSelected([]);
          setFeedback('');
        }, 1500);
      }
    }
  };

  const getCardClass = (cardId: string) => {
    if (selected.includes(cardId)) {
      if (feedback === 'correct') return 'correct';
      if (feedback === 'incorrect') return 'incorrect';
      return 'selected';
    }
    return '';
  };

  return (
    <GameLayout onReplayAudio={() => speechService.speak('Which two start with the same sound?')}>
      <div className="sound-detective-game">
        <p className="prompt">Which two start with the same sound?</p>
        <div className="card-container">
          {cards.map((card) => (
            <div
              key={card.id}
              className={`picture-card ${getCardClass(card.id)}`}
              onClick={() => handleCardClick(card.id)}
            >
              <PlaceholderSvg />
              <span style={{ marginTop: '10px' }}>{card.id}</span>
            </div>
          ))}
        </div>
      </div>
    </GameLayout>
  );
};

export default SoundDetectiveGame;
