import React, { useState, useEffect } from 'react';
import GameLayout from '../common/GameLayout';
import { speechService } from '../../services/SpeechService';
import { useAppContext } from '../../hooks/AppContext';
import { syllableWords } from '../../data/syllables';
import PlaceholderSvg from '../common/PlaceholderSvg';
import '../../styles/SyllableTap.css';

const SyllableTapGame: React.FC = () => {
  const { updateGameProgress } = useAppContext();
  const [round, setRound] = useState(0);
  const [currentWord, setCurrentWord] = useState(syllableWords[0]);
  const [tappedDots, setTappedDots] = useState(0);

  useEffect(() => {
    const newWord = syllableWords[round % syllableWords.length];
    setCurrentWord(newWord);
    setTappedDots(0);
    speechService.speak(`How many beats in the word ${newWord.id}? Tap the dots.`);
  }, [round]);

  const handleDotTap = () => {
    if (tappedDots < 4) {
      setTappedDots(tappedDots + 1);
    }
  };

  const checkAnswer = () => {
    const isCorrect = tappedDots === currentWord.syllables;
    updateGameProgress('1', 'syllable-tap', isCorrect);
    if (isCorrect) {
      speechService.speak('That is right!');
      // Animate the dots correctly
      setTimeout(() => {
        setRound(r => r + 1);
      }, 1500);
    } else {
      speechService.speak('Lets try that again.');
      setTappedDots(0);
    }
  };

  return (
    <GameLayout onReplayAudio={() => speechService.speak(`How many beats in the word ${currentWord.id}?`)}>
      <div className="syllable-tap-game">
        <div className="picture-container">
          <PlaceholderSvg />
        </div>
        <p className="prompt">Tap one dot for each beat in the word: <strong>{currentWord.id}</strong></p>
        <div className="dots-container">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`dot ${i < tappedDots ? 'tapped' : ''}`}
              onClick={handleDotTap}
            />
          ))}
        </div>
        <button onClick={checkAnswer} style={{marginTop: '20px', fontSize: '1.5rem', padding: '10px 20px'}}>Check</button>
      </div>
    </GameLayout>
  );
};

export default SyllableTapGame;
