import React, { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import ReplayAudioButton from './ReplayAudioButton';
import './GameLayout.css';

interface GameLayoutProps {
  children: ReactNode;
  onReplayAudio: () => void;
}

const GameLayout: React.FC<GameLayoutProps> = ({ children, onReplayAudio }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1); // Go back to the previous screen (WorldScreen)
  };

  return (
    <div className="game-layout">
      <header className="game-header">
        <button onClick={handleBack} className="nav-button">⬅️ Back</button>
        <ReplayAudioButton onClick={onReplayAudio} />
      </header>
      <main className="game-content">
        {children}
      </main>
    </div>
  );
};

export default GameLayout;
