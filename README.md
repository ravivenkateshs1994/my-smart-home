# My Smart Home

A responsive web dashboard and local smart-home backend.

## Current status
The React frontend remains a UI foundation with demo interactions. The new `backend/` directory adds the initial server-side Home Assistant API layer. The frontend is not yet connected to the backend, and no real device commands are currently issued by the app.

## Stack
- React + TypeScript + Vite frontend
- Node.js + TypeScript + Express backend
- Home Assistant REST API integration
- SQLite persistence planned for rooms, preferences and automations

## Run frontend
```bash
npm install
npm run dev
```

## Run backend locally
Requires Node.js 20+.
```bash
cd backend
npm install
cp .env.example .env
```
Set HA_URL and HA_TOKEN in backend/.env locally, then:
```bash
npm run dev
```
The API defaults to http://127.0.0.1:3001. See [backend/README.md](backend/README.md).

## Deployment
GitHub Pages hosts only the static frontend and cannot run this backend. The intended home deployment is a Home Assistant add-on using authenticated ingress. Add-on packaging, secure frontend integration and persistent storage are follow-up steps.

## Security
Never commit tokens, passwords or .env files. Never embed Home Assistant credentials in browser JavaScript. Do not expose the backend port to the public internet.
