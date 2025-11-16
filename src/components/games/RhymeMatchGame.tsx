import React, { useState, useEffect } from 'react';
import GameLayout from '../common/GameLayout';
import { speechService } from '../../services/SpeechService';
import { useAppContext } from '../../hooks/AppContext';
import { rhymingPairs } from '../../data/rhymes';
import { selectRhymeGameRound } from '../../utils/gameUtils';
import PlaceholderSvg from '../common/PlaceholderSvg';
import '../../styles/RhymeMatch.css';

const shuffleArray = <T,>(array: T[]): T[] => [...array].sort(() => Math.random() - 0.5);

const RhymeMatchGame: React.FC = () => {
  const { updateGameProgress } = useAppContext();
  const [round, setRound] = useState(0);
  const [cards, setCards] = useState<{ id: string; image: string; isRhyme: boolean }[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | ''>('');

  const setupRound = () => {
    const { correctPair, distractor } = selectRhymeGameRound(rhymingPairs, round);
    
    const newCards = [
      { id: correctPair.word1.id, image: correctPair.word1.imageFile, isRhyme: true },
      { id: correctPair.word2.id, image: correctPair.word2.imageFile, isRhyme: true },
      { id: distractor.id, image: distractor.imageFile, isRhyme: false },
    ];

    setCards(shuffleArray(newCards));
    setSelected([]);
    setFeedback('');
    speechService.speak('Tap the two pictures that rhyme.');
  };

  useEffect(() => {
    setupRound();
  }, [round]);

  const handleCardClick = (cardId: string) => {
    if (selected.length === 2 || feedback) return;

    const newSelected = [...selected, cardId];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      const isCorrect = cards.filter(c => newSelected.includes(c.id)).every(c => c.isRhyme);
      updateGameProgress('1', 'rhyme-match', isCorrect);
      if (isCorrect) {
        setFeedback('correct');
        speechService.speak('Great job! They rhyme.');
        setTimeout(() => setRound(r => r + 1), 2000);
      } else {
        setFeedback('incorrect');
        speechService.speak('Oops! Try again.');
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
    <GameLayout onReplayAudio={() => speechService.speak('Tap the two pictures that rhyme.')}>
      <div className="rhyme-match-game">
        <p className="prompt">Tap the two pictures that rhyme.</p>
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

export default RhymeMatchGame;
