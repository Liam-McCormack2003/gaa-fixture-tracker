import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import DashboardPage from './components/DashboardPage';
import FixturesPage from './components/FixturesPage';
import ResultsPage from './components/ResultsPage';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-100'}`}>
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <Routes>
        <Route path="/" element={<DashboardPage isDarkMode={isDarkMode} />} />
        <Route path="/fixtures" element={<FixturesPage isDarkMode={isDarkMode} />} />
        <Route path="/results" element={<ResultsPage isDarkMode={isDarkMode} />} />
      </Routes>
    </div>
  );
}

export default App;
