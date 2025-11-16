import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './hooks/AppContext';
import HomeScreen from './pages/HomeScreen';
import WorldScreen from './pages/WorldScreen';
import GameScreen from './pages/GameScreen';
import SettingsScreen from './pages/SettingsScreen';
import ProgressScreen from './pages/ProgressScreen';
import './App.css';

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/world/:worldId" element={<WorldScreen />} />
            <Route path="/world/:worldId/game/:gameId" element={<GameScreen />} />
            <Route path="/settings" element={<SettingsScreen />} />
            <Route path="/progress" element={<ProgressScreen />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
};

export default App;
