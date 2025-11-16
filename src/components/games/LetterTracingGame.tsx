import React, { useState, useEffect, useMemo } from 'react';
import GameLayout from '../common/GameLayout';
import { speechService } from '../../services/SpeechService';
import { useAppContext } from '../../hooks/AppContext';
import { tracingPaths } from '../../data/tracingPaths';
import '../../styles/LetterTracing.css';

const LetterTracingGame: React.FC = () => {
  const { activeLetters } = useAppContext();
  const [round, setRound] = useState(0);
  const [currentLetterId, setCurrentLetterId] = useState(activeLetters[0]?.id || 'a');
  const [tappedDots, setTappedDots] = useState(0);

  const pathData = useMemo(() => {
    const points = tracingPaths[currentLetterId];
    if (!points) return '';
    return 'M ' + points.map(p => `${p.x} ${p.y}`).join(' L ');
  }, [currentLetterId]);

  useEffect(() => {
    const letter = activeLetters[round % activeLetters.length];
    if (letter) {
      setCurrentLetterId(letter.id);
      setTappedDots(0);
      speechService.speak(`Let's trace the letter ${letter.lowercase}`);
    }
  }, [round, activeLetters]);

  const handleDotClick = (index: number) => {
    if (index === tappedDots) {
      setTappedDots(tappedDots + 1);
      if (index === tracingPaths[currentLetterId].length - 1) {
        speechService.speak('Great job!');
        setTimeout(() => setRound(r => r + 1), 1500);
      }
    }
  };

  const points = tracingPaths[currentLetterId] || [];

  return (
    <GameLayout onReplayAudio={() => speechService.speak(`Trace the letter ${currentLetterId}`)}>
      <div className="letter-tracing-game">
        <div className="tracing-canvas">
          <svg viewBox="0 0 100 100">
            <path d={pathData} className="letter-outline" />
            {tappedDots > 0 && (
              <path
                d={'M ' + points.slice(0, tappedDots + 1).map(p => `${p.x} ${p.y}`).join(' L ')}
                className="trace-path"
              />
            )}
            {points.map((point, i) => (
              <circle
                key={i}
                cx={point.x}
                cy={point.y}
                r="5"
                className={`trace-dot ${i < tappedDots ? 'completed' : ''}`}
                onClick={() => handleDotClick(i)}
              />
            ))}
          </svg>
        </div>
      </div>
    </GameLayout>
  );
};

export default LetterTracingGame;
