import { useState, useEffect } from 'react';

const useFixtures = (refreshInterval = 60000) => {
  const [fixtures, setFixtures] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFixtures = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5001/api/fixtures');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        // Handle both old format (array) and new format (object with fixtures and lastUpdated)
        if (Array.isArray(data)) {
          setFixtures(data);
        } else {
          setFixtures(data.fixtures || []);
          setLastUpdated(data.lastUpdated);
        }
        setError(null);
      } catch (err) {
        console.error('Error fetching fixtures:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFixtures();

    // Set up interval for automatic refresh
    const interval = setInterval(fetchFixtures, refreshInterval);

    return () => clearInterval(interval);
  }, [refreshInterval]);

  return { fixtures, lastUpdated, loading, error };
};

export default useFixtures;
