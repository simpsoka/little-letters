import React, { useState, useEffect } from 'react';
import { DndContext, useDraggable, useDroppable, DragEndEvent } from '@dnd-kit/core';
import GameLayout from '../common/GameLayout';
import { speechService } from '../../services/SpeechService';
import { useAppContext } from '../../hooks/AppContext';
import { Letter, Word } from '../../data/types';
import PlaceholderSvg from '../common/PlaceholderSvg';
import '../../styles/BuildTheWord.css';
import '../../styles/FindTheLetterBySound.css'; // Reusing .letter-tile

const shuffleArray = <T,>(array: T[]): T[] => [...array].sort(() => Math.random() - 0.5);

interface LetterTileProps {
  letter: Letter;
  isDraggable?: boolean;
}

const LetterTile: React.FC<LetterTileProps> = ({ letter, isDraggable = false }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: letter.id,
    disabled: !isDraggable,
  });
  const style = transform ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` } : {};

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes} className="letter-tile">
      {letter.lowercase}
    </div>
  );
};

interface LetterSlotProps {
  index: number;
  placedLetter: Letter | null;
}

const LetterSlot: React.FC<LetterSlotProps> = ({ index, placedLetter }) => {
  const { setNodeRef } = useDroppable({ id: `slot-${index}` });
  return (
    <div ref={setNodeRef} className="letter-slot">
      {placedLetter && <LetterTile letter={placedLetter} />}
    </div>
  );
};

const BuildTheWordGame: React.FC = () => {
  const { activeWords, activeLetters } = useAppContext();
  const [round, setRound] = useState(0);
  const [currentWord, setCurrentWord] = useState<Word | null>(null);
  const [letterPool, setLetterPool] = useState<Letter[]>([]);
  const [placedLetters, setPlacedLetters] = useState<(Letter | null)[]>([]);
  
  const setupRound = () => {
    if (activeWords.length === 0 || activeLetters.length < 4) return;
    const word = activeWords[round % activeWords.length];
    setCurrentWord(word);
    
    const wordLetters = word.letters.map(id => activeLetters.find(l => l.id === id)).filter(Boolean) as Letter[];
    const distractorPool = activeLetters.filter(l => !word.letters.includes(l.id));
    const distractor = shuffleArray(distractorPool)[0];
    
    setLetterPool(shuffleArray([...wordLetters, distractor]));
    setPlacedLetters(new Array(word.letters.length).fill(null));
    speechService.speak(`Build the word: ${word.decodableText}`);
  };

  useEffect(setupRound, [round, activeWords, activeLetters]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;
  
    const letterId = active.id as string;
    const slotIndex = parseInt((over.id as string).split('-')[1]);
  
    const letter = letterPool.find(l => l.id === letterId);
    if (!letter || placedLetters[slotIndex]) return;
  
    const newPlacedLetters = [...placedLetters];
    newPlacedLetters[slotIndex] = letter;
    setPlacedLetters(newPlacedLetters);
  
    setLetterPool(pool => pool.filter(l => l.id !== letterId));

    // Check for win condition
    if (newPlacedLetters.every(l => l !== null)) {
      const spelledWord = newPlacedLetters.map(l => l!.id).join('');
      const isCorrect = spelledWord === currentWord?.letters.join('');
      updateGameProgress('3', 'build-word', isCorrect);
      if (isCorrect) {
        speechService.speak('Well done!');
        setTimeout(() => setRound(r => r + 1), 2000);
      } else {
        speechService.speak('Not quite right. Try again!');
        setTimeout(setupRound, 2000); // Reset round
      }
    }
  };

  if (!currentWord) {
    return <div>Loading word...</div>;
  }

  return (
    <GameLayout onReplayAudio={() => speechService.speak(`Build the word: ${currentWord.decodableText}`)}>
      <DndContext onDragEnd={handleDragEnd}>
        <div className="build-word-game">
          <div className="picture-container">
            <PlaceholderSvg />
          </div>
          <div className="letter-slots">
            {placedLetters.map((letter, index) => (
              <LetterSlot key={index} index={index} placedLetter={letter} />
            ))}
          </div>
          <div className="letter-pool">
            {letterPool.map(letter => (
              <LetterTile key={letter.id} letter={letter} isDraggable={true} />
            ))}
          </div>
        </div>
      </DndContext>
    </GameLayout>
  );
};

export default BuildTheWordGame;
