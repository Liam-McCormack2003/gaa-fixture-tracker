import React, { useState, useMemo } from 'react';
import FixtureCard from './FixtureCard';
import useFixtures from '../hooks/useFixtures';
import { formatLastUpdated } from '../utils/timeUtils';

const sports = ["All", "Football", "Hurling"];

function FixturesPage({ isDarkMode }) {
  const [selectedSport, setSelectedSport] = useState("All");
  const [selectedCounty, setSelectedCounty] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const { fixtures, lastUpdated, loading, error } = useFixtures(60000); // Refresh every 60 seconds

  const counties = useMemo(() => {
    const allCounties = new Set(["All"]);
    fixtures.forEach(fixture => {
      allCounties.add(fixture.homeTeam);
      allCounties.add(fixture.awayTeam);
    });
    return Array.from(allCounties).sort((a, b) => a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b));
  }, [fixtures]);

  const upcoming = useMemo(() => {
    return fixtures
      .filter(f => f.status === 'upcoming')
      .filter(f => {
        const sportMatch = selectedSport === "All" || f.sport === selectedSport;
        const countyMatch = selectedCounty === "All" || f.homeTeam === selectedCounty || f.awayTeam === selectedCounty;
        const searchMatch = searchTerm === "" || 
          f.homeTeam.toLowerCase().includes(searchTerm.toLowerCase()) ||
          f.awayTeam.toLowerCase().includes(searchTerm.toLowerCase()) ||
          f.competition.toLowerCase().includes(searchTerm.toLowerCase());
        return sportMatch && countyMatch && searchMatch;
      });
  }, [fixtures, selectedSport, selectedCounty, searchTerm]);

  return (
    <>
      {/* Filters */}
      <div className={`shadow-sm py-4 px-4 sticky top-0 z-10 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-2xl mx-auto space-y-4">
          {/* Search Box */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Search Fixtures</label>
            <input
              type="text"
              placeholder="Search by team or competition..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500"
            />
          </div>

          {/* Sport & County Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-500 mb-1">Filter by Sport</label>
              <div className="flex gap-2">
                {sports.map(sport => (
                  <button
                    key={sport}
                    onClick={() => setSelectedSport(sport)}
                    className={`px-3 py-1 rounded-full text-sm font-semibold border transition-colors ${
                      selectedSport === sport
                        ? 'bg-green-600 text-white border-green-600'
                        : 'bg-white text-gray-600 border-gray-300 hover:border-green-400'
                    }`}
                  >
                    {sport}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-500 mb-1">Filter by County</label>
              <select
                value={selectedCounty}
                onChange={(e) => setSelectedCounty(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-1 text-sm text-gray-700 focus:outline-none focus:border-green-500"
              >
                {counties.map(county => (
                  <option key={county} value={county}>{county}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-700">Upcoming Fixtures</h2>
          {loading && <span className="text-sm text-gray-500">Updating...</span>}
        </div>

        {/* Last Updated Info */}
        {lastUpdated && (
          <div className="text-xs text-gray-500 mb-4">
            Last updated: {formatLastUpdated(lastUpdated)}
          </div>
        )}

        {error && (
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4">
            <p className="text-sm">Unable to fetch from server. Make sure the backend is running on port 5001.</p>
            <p className="text-xs mt-1">{error}</p>
          </div>
        )}

          {upcoming.length > 0 ? (
          upcoming.map(fixture => (
            <FixtureCard key={fixture.id} fixture={fixture} isDarkMode={isDarkMode} />
          ))
        ) : (
          <p className="text-gray-400 text-sm">
            {loading ? 'Loading fixtures...' : 'No upcoming fixtures found.'}
          </p>
        )}
      </main>
    </>
  );
}

export default FixturesPage;