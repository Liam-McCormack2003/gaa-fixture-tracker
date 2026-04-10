# GAA Fixture Tracker - Live Update System

## Setup Complete ✅

Your app now has a complete live updating system for GAA fixtures and results!

## What's New

### Backend Architecture
- **Express Server** running on `http://localhost:5001`
- **Web Scraper** that fetches GAA data from GAA.ie and ESPN
- **Automatic Updates** every 30 minutes via node-cron
- **Fallback Data** when scraping fails (included real fixtures for testing)
- **REST API** endpoints for fixtures filtering

### Frontend Updates
- **Custom Hook** (`useFixtures`) that fetches from backend every 60 seconds
- **Real-time Status** - Shows "Updating..." indicator when fetching
- **Error Handling** - Yellow alerts if server isn't running
- **Auto-refresh** - Data updates automatically every minute

## Running the App

### Terminal 1 - Start the Backend
```bash
node /Users/liammccormack/Desktop/gaa-fixture-tracker/server/server.js
```

### Terminal 2 - React App (should already be running)
```bash
cd /Users/liammccormack/Desktop/gaa-fixture-tracker
npm start
```

Both should be running when you test:
- React: http://localhost:3000
- Backend: http://localhost:5001/api/fixtures

## API Endpoints

The backend provides these endpoints:
- `GET /api/fixtures` - All fixtures
- `GET /api/fixtures/:id` - Specific fixture
- `GET /api/fixtures/sport/Football` - Filter by sport
- `GET /api/fixtures/county/Dublin` - Filter by county  
- `GET /health` - Server health check

## How It Works

1. **React App Loads** → Calls `useFixtures` hook
2. **Hook Fetches** → Makes request to backend on port 5001
3. **Backend Scrapes** → Tries to get live GAA data
4. **Data Returns** → Fixtures display in the UI
5. **Auto-Updates** → Every 60 seconds automatically refreshes
6. **Server Updates** → Every 30 minutes backend re-scrapes

## Future Enhancements

To make it truly live with real GAA data:
- Update the scraper URLs in `server/server.js` to target live GAA data sources
- Consider using a sports API service for more reliable data
- Add database storage instead of in-memory fixtures
- Add admin panel to manually update fixtures

## File Structure

```
server/
├── server.js          # Express app with scraper
├── package.json       # Backend dependencies
├── .env              # Environment variables
└── README.md         # Backend docs

src/
├── hooks/
│   └── useFixtures.js # Custom hook for fetching
├── components/
│   ├── FixturesPage.jsx
│   ├── ResultsPage.jsx
│   └── Navbar.jsx
└── data/
    └── fixtures.js    # Fallback/test data
```

## Troubleshooting

**Backend won't start:**
```bash
# Check if port 5001 is in use
lsof -i :5001

# If in use, kill the process
kill -9 <PID>
```

**React shows yellow error:**
- Make sure backend is running on port 5001
- Check browser console for CORS errors
- Verify `useFixtures.js` is using correct port

**No data showing:**
- Check terminal output for scraper errors
- Fallback data should always load
- Check `/api/fixtures` endpoint directly in browser
