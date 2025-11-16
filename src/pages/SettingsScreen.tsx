import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../hooks/AppContext';
import { letters as allLetters } from '../data/letters';
import { words as allWords } from '../data/words';
import { Letter, Word } from '../data/types';
import '../styles/SettingsScreen.css';

const SettingsScreen: React.FC = () => {
  const { activeLetters, setActiveLetters, activeWords, setActiveWords } = useAppContext();

  const handleLetterToggle = (letter: Letter) => {
    setActiveLetters(prev =>
      prev.some(l => l.id === letter.id)
        ? prev.filter(l => l.id !== letter.id)
        : [...prev, letter]
    );
  };

  const handleWordToggle = (word: Word) => {
    setActiveWords(prev =>
      prev.some(w => w.id === word.id)
        ? prev.filter(w => w.id !== word.id)
        : [...prev, word]
    );
  };

  return (
    <div className="settings-screen">
      <Link to="/" className="nav-button" style={{ position: 'absolute', top: '20px', left: '20px' }}>🏠</Link>
      <h1>Settings</h1>
      
      <div className="settings-section">
        <h2>Active Letters</h2>
        <div className="checkbox-grid">
          {allLetters.map(letter => (
            <label key={letter.id} className="checkbox-label">
              <input
                type="checkbox"
                checked={activeLetters.some(l => l.id === letter.id)}
                onChange={() => handleLetterToggle(letter)}
              />
              {letter.lowercase}
            </label>
          ))}
        </div>
      </div>

      <div className="settings-section">
        <h2>Active Words</h2>
        <div className="checkbox-grid">
          {allWords.map(word => (
            <label key={word.id} className="checkbox-label">
              <input
                type="checkbox"
                checked={activeWords.some(w => w.id === word.id)}
                onChange={() => handleWordToggle(word)}
              />
              {word.decodableText}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;
