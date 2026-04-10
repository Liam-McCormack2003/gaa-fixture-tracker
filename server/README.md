# GAA Fixture Tracker - Backend Setup

This backend server scrapes live GAA fixture data and serves it to the React frontend.

## Quick Start

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Start the Backend Server
```bash
npm start
```

The server will run on `http://localhost:5000`

### 3. In another terminal, start the React App
```bash
# From the project root
npm start
```

The React app will run on `http://localhost:3000`

## How It Works

- **Web Scraping**: The backend scrapes GAA fixture data from GAA.ie and ESPN
- **Automatic Updates**: Data is refreshed every 30 minutes automatically
- **API Endpoints**: 
  - `GET /api/fixtures` - Get all fixtures
  - `GET /api/fixtures/:id` - Get a specific fixture
  - `GET /api/fixtures/sport/:sport` - Filter by sport
  - `GET /api/fixtures/county/:county` - Filter by county
  - `GET /health` - Check server status

## Features

- Continuously scrapes and updates GAA fixture data
- Returns data in real-time when available
- Falls back to default fixtures if scraping fails
- CORS enabled for React frontend
- Automatic scheduling with node-cron

## Environment Variables

Create a `.env` file in the server folder:
```
PORT=5000
NODE_ENV=development
```

## Dependencies

- **express** - Web server framework
- **axios** - HTTP client for scraping
- **cheerio** - HTML parser for web scraping
- **cors** - Enable cross-origin requests
- **node-cron** - Schedule automatic updates
- **dotenv** - Environment variable management

## Troubleshooting

**"Cannot find module" errors:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**CORS errors in browser console:**
- Make sure the backend server is running on port 5000
- The frontend will show a yellow warning if it can't connect

**No fixtures showing:**
- The scraper will show "Updating..." while fetching
- If it fails, it falls back to default fixtures
- Check the terminal for scraper error messages
