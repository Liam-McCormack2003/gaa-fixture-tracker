# GAA Fixture Tracker - Deployment Guide

## Deploy Frontend to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project root
vercel
```

Vercel will automatically detect it's a Create React App and build it.

## Deploy Backend to Heroku

```bash
# Install Heroku CLI
brew tap heroku/brew && brew install heroku

# Login to Heroku
heroku login

# Create new app
heroku create gaa-fixture-tracker-api

# Set environment variables
heroku config:set -a gaa-fixture-tracker-api PORT=5001

# Deploy
git push heroku main

# View logs
heroku logs -a gaa-fixture-tracker-api --tail
```

## Deploy Backend to Railway.app

1. Push code to GitHub
2. Go to railway.app and sign in
3. Create new project → Import from GitHub
4. Select this repository
5. Railway auto-detects Node.js backend in `/server`
6. Set PORT environment variable to 5001
7. Deploy

## Full Stack Deployment (Vercel + Railway)

1. Deploy frontend to Vercel (see above)
2. Deploy backend to Railway.app (see above)
3. Update `REACT_APP_API_URL` environment variable in Vercel to Railway backend URL
4. Redeploy frontend

## Development

For local development with both frontend and backend:

```bash
# Terminal 1: Start backend
cd server
npm install
node server.js

# Terminal 2: Start frontend
npm install
npm start
```

Visit http://localhost:3000

## Production Build

```bash
# Build React app for production
npm run build

# The build folder is ready for deployment
# Serve with: npx serve -s build
```
