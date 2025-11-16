import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/HomeScreen.css';

const worlds = [
  { id: 1, name: 'Sounds', path: '/world/1' },
  { id: 2, name: 'Letters', path: '/world/2' },
  { id: 3, name: 'Words', path: '/world/3' },
  { id: 4, name: 'Little Stories', path: '/world/4' },
];

const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const pressTimer = useRef<NodeJS.Timeout | null>(null);

  const handlePressStart = () => {
    pressTimer.current = setTimeout(() => {
      navigate('/settings');
    }, 2000); // 2-second hold
  };

  const handlePressEnd = () => {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
    }
  };

  return (
    <div className="home-screen">
      <h1 className="title">Literacy Adventure</h1>
      <div
        className="parent-icon"
        onMouseDown={handlePressStart}
        onMouseUp={handlePressEnd}
        onTouchStart={handlePressStart}
        onTouchEnd={handlePressEnd}
        title="Hold to open parent area"
      >
        ⚙️ {/* Using a simple emoji for the gear icon */}
      </div>
      <div className="worlds-container">
        {worlds.map((world) => (
          <Link key={world.id} to={world.path} className="world-card">
            {world.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomeScreen;
