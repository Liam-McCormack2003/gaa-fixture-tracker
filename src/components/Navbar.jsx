import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar({ isDarkMode, setIsDarkMode }) {
  const location = useLocation();

  const linkClass = (path) =>
    `px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
      location.pathname === path
        ? 'bg-white text-green-700'
        : 'text-white hover:bg-green-600'
    }`;

  return (
    <header className="bg-green-700 text-white py-6 shadow-md">
      <div className="flex justify-between items-center px-4 mb-4">
        <h1 className="text-3xl font-bold">🏐 GAA Fixture Tracker</h1>
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="px-3 py-2 rounded-lg bg-green-600 hover:bg-green-800 transition-colors text-white"
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
      </div>
      <p className="text-center text-green-200 text-sm mb-4">Fixtures & Results</p>
      <div className="flex justify-center gap-2">
        <Link to="/" className={linkClass('/')}>Dashboard</Link>
        <Link to="/fixtures" className={linkClass('/fixtures')}>Fixtures</Link>
        <Link to="/results" className={linkClass('/results')}>Results</Link>
      </div>
    </header>
  );
}

export default Navbar;