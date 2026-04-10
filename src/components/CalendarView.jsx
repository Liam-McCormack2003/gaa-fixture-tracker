import React, { useMemo } from 'react';

function CalendarView({ fixtures, isDarkMode }) {
  const currentDate = new Date(2026, 3, 10); // April 10, 2026
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  // Get all days in current month
  const firstDay = new Date(currentYear, currentMonth, 1);
  const lastDay = new Date(currentYear, currentMonth + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();

  // Group fixtures by date
  const fixturesByDate = useMemo(() => {
    const map = {};
    fixtures.forEach(fixture => {
      const key = fixture.date;
      if (!map[key]) {
        map[key] = [];
      }
      map[key].push(fixture);
    });
    return map;
  }, [fixtures]);

  const monthName = firstDay.toLocaleDateString('en-IE', { month: 'long', year: 'numeric' });
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const calendarDays = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
    <div className={`rounded-lg shadow-md p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <h3 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
        📅 {monthName}
      </h3>

      {/* Days of week header */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {daysOfWeek.map(day => (
          <div
            key={day}
            className={`text-center font-semibold py-2 text-sm ${
              isDarkMode ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {calendarDays.map((day, index) => {
          if (day === null) {
            return (
              <div
                key={`empty-${index}`}
                className={`aspect-square rounded ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}
              />
            );
          }

          const dateStr = `2026-04-${String(day).padStart(2, '0')}`;
          const dayFixtures = fixturesByDate[dateStr] || [];
          const isToday = day === currentDate.getDate();

          return (
            <div
              key={day}
              className={`aspect-square rounded-lg p-2 cursor-pointer transition-all hover:shadow-md ${
                isToday
                  ? `ring-2 ring-green-600 ${isDarkMode ? 'bg-green-900' : 'bg-green-50'}`
                  : isDarkMode
                  ? 'bg-gray-700'
                  : 'bg-gray-50'
              }`}
            >
              <div
                className={`text-sm font-bold mb-1 ${
                  isToday
                    ? 'text-green-600'
                    : isDarkMode
                    ? 'text-gray-200'
                    : 'text-gray-700'
                }`}
              >
                {day}
              </div>
              <div className="space-y-1">
                {dayFixtures.length > 0 && (
                  <>
                    <div className="text-xs font-semibold text-green-600">
                      {dayFixtures.length} match{dayFixtures.length !== 1 ? 'es' : ''}
                    </div>
                    <div className="text-xs space-y-0.5">
                      {dayFixtures.slice(0, 2).map((fixture, i) => (
                        <div
                          key={i}
                          className={`truncate ${
                            fixture.status === 'result'
                              ? 'text-blue-400'
                              : 'text-orange-400'
                          }`}
                          title={`${fixture.homeTeam} vs ${fixture.awayTeam}`}
                        >
                          {fixture.homeTeam.length + fixture.awayTeam.length > 15
                            ? `${fixture.homeTeam.substring(0, 4)}...`
                            : fixture.homeTeam}
                        </div>
                      ))}
                      {dayFixtures.length > 2 && (
                        <div className="text-xs text-gray-500">
                          +{dayFixtures.length - 2} more
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-400 rounded"></div>
          <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>Upcoming</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-400 rounded"></div>
          <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>Result</span>
        </div>
      </div>
    </div>
  );
}

export default CalendarView;
