import React from 'react';
import CalendarView from './CalendarView';
import StatisticsDashboard from './StatisticsDashboard';
import useFixtures from '../hooks/useFixtures';

function DashboardPage({ isDarkMode }) {
  const { fixtures, lastUpdated, loading, error } = useFixtures(60000);

  return (
    <main className={`max-w-6xl mx-auto px-4 py-8 ${isDarkMode ? 'text-white' : ''}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
          Dashboard
        </h2>
        {loading && <span className="text-sm text-gray-500">Updating...</span>}
      </div>

      {error && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4">
          <p className="text-sm">Unable to fetch from server. Make sure the backend is running on port 5001.</p>
          <p className="text-xs mt-1">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <CalendarView fixtures={fixtures} isDarkMode={isDarkMode} />
        </div>
        <div>
          <StatisticsDashboard fixtures={fixtures} isDarkMode={isDarkMode} />
        </div>
      </div>
    </main>
  );
}

export default DashboardPage;
