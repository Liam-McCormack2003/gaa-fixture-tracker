import React, { useMemo } from 'react';

function StatisticsDashboard({ fixtures, isDarkMode }) {
  const stats = useMemo(() => {
    const total = fixtures.length;
    const upcoming = fixtures.filter(f => f.status === 'upcoming').length;
    const results = fixtures.filter(f => f.status === 'result').length;
    
    const football = fixtures.filter(f => f.sport === 'Football').length;
    const hurling = fixtures.filter(f => f.sport === 'Hurling').length;

    // Count by competition
    const competitions = {};
    fixtures.forEach(fixture => {
      competitions[fixture.competition] = (competitions[fixture.competition] || 0) + 1;
    });

    // Count by county
    const counties = {};
    fixtures.forEach(fixture => {
      counties[fixture.homeTeam] = (counties[fixture.homeTeam] || 0) + 1;
      counties[fixture.awayTeam] = (counties[fixture.awayTeam] || 0) + 1;
    });

    const topCounties = Object.entries(counties)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return {
      total,
      upcoming,
      results,
      football,
      hurling,
      competitions,
      topCounties,
      uniqueCompetitions: Object.keys(competitions).length,
      uniqueCounties: Object.keys(counties).length,
    };
  }, [fixtures]);

  return (
    <div className={`rounded-lg shadow-md p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <h3 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
        📊 Statistics
      </h3>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Fixtures"
          value={stats.total}
          icon="🎯"
          isDarkMode={isDarkMode}
        />
        <StatCard
          label="Upcoming"
          value={stats.upcoming}
          icon="⏰"
          isDarkMode={isDarkMode}
          highlight="orange"
        />
        <StatCard
          label="Completed"
          value={stats.results}
          icon="✅"
          isDarkMode={isDarkMode}
          highlight="blue"
        />
        <StatCard
          label="Competitions"
          value={stats.uniqueCompetitions}
          icon="🏆"
          isDarkMode={isDarkMode}
        />
      </div>

      {/* Sport Breakdown */}
      <div className={`rounded-lg p-4 mb-6 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
        <h4 className={`font-semibold mb-4 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
          Sport Breakdown
        </h4>
        <div className="space-y-3">
          <ProgressBar
            label="Football"
            value={stats.football}
            total={stats.total}
            color="bg-blue-600"
            isDarkMode={isDarkMode}
          />
          <ProgressBar
            label="Hurling"
            value={stats.hurling}
            total={stats.total}
            color="bg-amber-600"
            isDarkMode={isDarkMode}
          />
        </div>
      </div>

      {/* Top Counties */}
      <div className={`rounded-lg p-4 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
        <h4 className={`font-semibold mb-4 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
          Most Active Counties
        </h4>
        <div className="space-y-2">
          {stats.topCounties.map(([county, count], index) => (
            <div key={county} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-green-600">#{index + 1}</span>
                <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                  {county}
                </span>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-bold ${
                  isDarkMode
                    ? 'bg-green-900 text-green-200'
                    : 'bg-green-100 text-green-700'
                }`}
              >
                {count} matches
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, isDarkMode, highlight }) {
  const bgColor = highlight
    ? highlight === 'orange'
      ? isDarkMode
        ? 'bg-orange-900'
        : 'bg-orange-50'
      : isDarkMode
      ? 'bg-blue-900'
      : 'bg-blue-50'
    : isDarkMode
    ? 'bg-gray-700'
    : 'bg-gray-50';

  const textColor = highlight
    ? highlight === 'orange'
      ? 'text-orange-600'
      : 'text-blue-600'
    : 'text-green-600';

  return (
    <div className={`rounded-lg p-4 ${bgColor}`}>
      <div className="text-3xl mb-2">{icon}</div>
      <div className={`text-2xl font-bold ${textColor}`}>{value}</div>
      <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        {label}
      </div>
    </div>
  );
}

function ProgressBar({ label, value, total, color, isDarkMode }) {
  const percentage = Math.round((value / total) * 100);

  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>{label}</span>
        <span className={`font-semibold ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
          {value} ({percentage}%)
        </span>
      </div>
      <div className={`w-full rounded-full h-2 ${isDarkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
        <div
          className={`h-2 rounded-full transition-all ${color}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

export default StatisticsDashboard;
