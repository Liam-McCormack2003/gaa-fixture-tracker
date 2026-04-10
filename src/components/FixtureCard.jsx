import React, { useState, useEffect } from 'react';
import { getTimeUntilMatch } from '../utils/timeUtils';

function FixtureCard({ fixture, isDarkMode }) {
  const isResult = fixture.status === 'result';
  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    if (!isResult) {
      const updateCountdown = () => {
        const time = getTimeUntilMatch(fixture.date, fixture.time);
        setCountdown(time);
      };
      
      updateCountdown();
      const interval = setInterval(updateCountdown, 60000); // Update every minute
      
      return () => clearInterval(interval);
    }
  }, [fixture.date, fixture.time, isResult]);

  return (
    <div className={`rounded-xl shadow-md p-5 mb-4 border-l-4 border-green-600 hover:shadow-lg transition-shadow ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}>
      
      {/* Competition & Sport Badge */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-semibold text-white bg-green-600 px-2 py-1 rounded-full">
          {fixture.competition}
        </span>
        <div className="flex gap-2">
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${isDarkMode ? 'bg-green-900 text-green-200' : 'bg-green-100 text-green-700'}`}>
            {fixture.sport}
          </span>
          {isResult && (
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${isDarkMode ? 'bg-gray-700 text-gray-200' : 'bg-gray-200 text-gray-800'}`}>
              Final
            </span>
          )}
          {!isResult && countdown && (
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
              countdown.isLive 
                ? `${isDarkMode ? 'bg-red-900 text-red-200' : 'bg-red-100 text-red-700'} animate-pulse` 
                : isDarkMode ? 'bg-blue-900 text-blue-200' : 'bg-blue-100 text-blue-700'
            }`}>
              {countdown.text}
            </span>
          )}
        </div>
      </div>

      {/* Teams & Score */}
      <div className="flex justify-between items-center my-3">
        <h2 className={`text-lg font-bold w-2/5 text-center ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>{fixture.homeTeam}</h2>
        
        {isResult ? (
          <div className="text-center">
            <span className="text-xl font-extrabold text-green-600">{fixture.homeScore}</span>
            <span className={`mx-2 ${isDarkMode ? 'text-gray-600' : 'text-gray-400'}`}>v</span>
            <span className="text-xl font-extrabold text-green-600">{fixture.awayScore}</span>
          </div>
        ) : (
          <div className="text-center">
            <span className={`text-lg font-bold ${isDarkMode ? 'text-gray-600' : 'text-gray-400'}`}>vs</span>
            <p className="text-sm font-semibold text-green-600 mt-1">{fixture.time}</p>
          </div>
        )}

        <h2 className={`text-lg font-bold w-2/5 text-center ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>{fixture.awayTeam}</h2>
      </div>

      {/* Date & Venue */}
      <div className={`border-t pt-3 mt-3 flex justify-between text-xs flex-wrap gap-2 ${isDarkMode ? 'border-gray-700 text-gray-400' : 'text-gray-500 border-gray-200'}`}>
        <span>📅 {new Date(fixture.date).toDateString()}</span>
        <span>📍 {fixture.venue}</span>
      </div>
    </div>
  );
}

export default FixtureCard;