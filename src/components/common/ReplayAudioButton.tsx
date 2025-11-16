import React from 'react';
import './ReplayAudioButton.css';

interface ReplayAudioButtonProps {
  onClick: () => void;
  label?: string;
}

const ReplayAudioButton: React.FC<ReplayAudioButtonProps> = ({ onClick, label = 'Replay Audio' }) => {
  return (
    <button className="replay-audio-button" onClick={onClick} aria-label={label}>
      🔊 {/* Speaker emoji */}
    </button>
  );
};

export default ReplayAudioButton;
