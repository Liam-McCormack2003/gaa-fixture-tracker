const express = require('express');
const cors = require('cors');
const axios = require('axios');
const cheerio = require('cheerio');
const cron = require('node-cron');
require('dotenv').config();

const { scrapeGAAFixtures, getVerifiedFixtures } = require('./scraper');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Store fixtures in memory with last updated timestamp
let fixturesData = [];
let lastUpdated = null;

// Main scraper function - attempts live scraping, falls back to verified fixtures
async function updateGAAFixtures() {
  try {
    console.log('Attempting to scrape live fixtures from GAA.ie...');
    const scrapedFixtures = await scrapeGAAFixtures();
    
    if (scrapedFixtures && scrapedFixtures.length > 0) {
      fixturesData = scrapedFixtures;
      lastUpdated = new Date().toISOString();
      console.log(`✓ Successfully scraped ${scrapedFixtures.length} live fixtures from GAA.ie`);
    } else {
      console.log('No live fixtures scraped, using verified fixtures...');
      fixturesData = getVerifiedFixtures();
      lastUpdated = new Date().toISOString();
      console.log(`✓ Loaded ${fixturesData.length} verified GAA fixtures`);
    }
  } catch (error) {
    console.error('Scraping error:', error.message);
    console.log('Using verified fixtures as fallback...');
    fixturesData = getVerifiedFixtures();
    lastUpdated = new Date().toISOString();
    console.log(`✓ Loaded ${fixturesData.length} verified GAA fixtures`);
  }
}

// API Routes
app.get('/api/fixtures', (req, res) => {
  res.json({
    fixtures: fixturesData,
    lastUpdated: lastUpdated
  });
});

app.get('/api/status', (req, res) => {
  res.json({
    status: 'Server is running',
    fixturesCount: fixturesData.length,
    lastUpdated: lastUpdated
  });
});

app.get('/api/fixtures/:id', (req, res) => {
  const fixture = fixturesData.find(f => f.id == req.params.id);
  if (fixture) {
    res.json(fixture);
  } else {
    res.status(404).json({ error: 'Fixture not found' });
  }
});

app.get('/api/fixtures/sport/:sport', (req, res) => {
  const fixtures = fixturesData.filter(f => f.sport.toLowerCase() === req.params.sport.toLowerCase());
  res.json(fixtures);
});

app.get('/api/fixtures/county/:county', (req, res) => {
  const fixtures = fixturesData.filter(f => 
    f.homeTeam.toLowerCase().includes(req.params.county.toLowerCase()) ||
    f.awayTeam.toLowerCase().includes(req.params.county.toLowerCase())
  );
  res.json(fixtures);
});

app.get('/health', (req, res) => {
  res.json({ status: 'Server is running', fixturesCount: fixturesData.length });
});

// Schedule scraping every 2 hours
cron.schedule('0 */2 * * *', () => {
  console.log('\n[' + new Date().toISOString() + '] Running scheduled fixture update...');
  updateGAAFixtures();
});

// Initial update on startup
console.log('Starting GAA Fixture Tracker Server...');
updateGAAFixtures().then(() => {
  // Start server after initial data load
  app.listen(PORT, () => {
    console.log(`\n✓ Server running on http://localhost:${PORT}`);
    console.log(`✓ Fixtures endpoint: http://localhost:${PORT}/api/fixtures`);
    console.log(`✓ Total fixtures loaded: ${fixturesData.length}`);
  });
}).catch(err => {
  console.error('Failed to initialize:', err);
  process.exit(1);
});
