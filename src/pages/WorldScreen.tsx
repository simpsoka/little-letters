import React from 'react';
import { useParams, Link } from 'react-router-dom';
import '../styles/WorldScreen.css';
import { worldGames, worldNames } from '../data/worlds';

const WorldScreen: React.FC = () => {
  const { worldId } = useParams<{ worldId: string }>();

  if (!worldId || !worldGames[worldId as keyof typeof worldGames]) {
    return <div>World not found</div>;
  }

  const games = worldGames[worldId as keyof typeof worldGames];
  const worldName = worldNames[worldId];

  return (
    <div className="world-screen">
      <div className="navigation-bar">
        <Link to="/" className="nav-button">🏠</Link>
      </div>
      <h1 className="world-title">{worldName}</h1>
      <div className="games-container">
        {games.map((game) => (
          <Link
            key={game.id}
            to={`/world/${worldId}/game/${game.id}`}
            className="game-card"
          >
            {game.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default WorldScreen;
