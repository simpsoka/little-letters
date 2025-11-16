import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../hooks/AppContext';
import '../styles/ProgressScreen.css';
import { worldGames, worldNames } from '../data/worlds';

const ProgressScreen: React.FC = () => {
  const { progress } = useAppContext();

  const calculateAccuracy = (correct: number, total: number) => {
    if (total === 0) return '0%';
    return `${Math.round((correct / total) * 100)}%`;
  };

  return (
    <div className="progress-screen">
      <Link to="/" className="nav-button" style={{ position: 'absolute', top: '20px', left: '20px' }}>🏠</Link>
      <h1>Child's Progress</h1>
      {Object.keys(worldNames).map(worldId => (
        <div key={worldId} className="world-progress">
          <h2>{worldNames[worldId]}</h2>
          {worldGames[worldId as keyof typeof worldGames]?.map(game => {
            const gameProgress = progress[worldId]?.[game.id];
            return (
              <div key={game.id} className="game-progress-item">
                <span className="game-name">{game.name}</span>
                {gameProgress ? (
                  <>
                    <span className="accuracy">
                      Accuracy: {calculateAccuracy(gameProgress.correct, gameProgress.total)}
                    </span>
                    <span className="last-played">
                      Last played: {new Date(gameProgress.lastPlayed).toLocaleDateString()}
                    </span>
                  </>
                ) : (
                  <span>Not played yet</span>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default ProgressScreen;
