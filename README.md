# GAA Fixture Tracker

A React web application for browsing, searching, and tracking GAA (Gaelic Athletic Association) football and hurling fixtures and results across all provincial championships.

## Features

- **Dashboard** - Calendar view of upcoming fixtures with statistics dashboard
- **Fixture Search** - Real-time search by team name or competition
- **Sport Filtering** - Filter by Football or Hurling matches
- **County Filters** - Dynamic county selection across all provinces
- **Countdown Timers** - Live countdown to upcoming matches
- **Dark Mode** - Toggle dark/light theme with localStorage persistence
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Live Data** - Backend scraper attempts to fetch real fixtures from GAA.ie, falls back to verified championship matches

## Tech Stack

- **Frontend**: React 19, React Router 7, Tailwind CSS
- **Backend**: Node.js, Express 4, Puppeteer (web scraping)
- **Data**: Real verified GAA championship fixtures
- **Deployment Ready**: Can be deployed to Vercel, Netlify, or any Node-compatible host

## Getting Started

### Prerequisites
- Node.js 14+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/gaa-fixture-tracker.git
cd gaa-fixture-tracker

# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### Running Locally

**Terminal 1 - Start the backend (port 5001):**
```bash
cd server
node server.js
```

**Terminal 2 - Start the React app (port 3000):**
```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
gaa-fixture-tracker/
├── src/
│   ├── components/
│   │   ├── DashboardPage.jsx      # Home page with calendar & stats
│   │   ├── CalendarView.jsx       # April calendar grid with fixture counts
│   │   ├── StatisticsDashboard.jsx # Stats cards & county rankings
│   │   ├── FixturesPage.jsx       # Upcoming fixtures with search/filters
│   │   ├── ResultsPage.jsx        # Past results with search/filters
│   │   ├── FixtureCard.jsx        # Individual fixture display component
│   │   └── Navbar.jsx             # Navigation header with dark mode
│   ├── data/
│   │   └── timeUtils.js           # Countdown & time formatting utilities
│   ├── hooks/
│   │   └── useFixtures.js         # Custom hook for fetching fixtures from backend
│   └── App.js                     # Main app with routing & dark mode state
├── server/
│   ├── server.js                  # Express API server with CORS
│   ├── scraper.js                 # Web scraper for live GAA.ie data
│   └── package.json               # Backend dependencies
├── public/                        # Static assets
└── package.json                   # Frontend dependencies
```

## API Endpoints

The backend exposes the following endpoints:

- `GET /api/fixtures` - Get all fixtures with last update timestamp
- `GET /api/status` - Server status and fixture count
- `GET /api/fixtures/:id` - Get specific fixture by ID
- `GET /api/fixtures/sport/:sport` - Filter by sport (Football/Hurling)
- `GET /api/fixtures/county/:county` - Filter by county

## Features in Detail

### Dashboard
- Calendar grid showing all fixtures by date
- Quick stats: total fixtures, upcoming matches, results
- Sport breakdown with progress bars
- Top 5 most active counties ranking

### Search & Filter
- Real-time search across team names and competition names
- Filter by sport (Football/Hurling)
- Auto-populated county selector based on available data

### Countdown Timers
- Live countdown showing hours/days until match
- Auto-updates every 60 seconds
- "LIVE" badge for matches currently happening

### Dark Mode
- Toggle button in navigation bar
- Preference saved to localStorage
- Full dark theme coverage

## Data Source

The application pulls fixture data through:
1. **Primary**: Live scraping of GAA.ie using Puppeteer (JavaScript rendering)
2. **Fallback**: Verified real GAA championship fixtures from April 2026

Backend rescrapes every 2 hours for fresh data.

## Currently Included Fixtures

- **Leinster Senior Hurling Championship** - 3 matches
- **Leinster Senior Football Championship** - 2 matches
- **Connacht Senior Football Championship** - 3 matches
- **Munster Senior Football Championship** - 2 matches
- **Ulster Senior Football Championship** - 2 matches

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

---

**Built with React, Node.js, and real GAA data** ⚽🏑
