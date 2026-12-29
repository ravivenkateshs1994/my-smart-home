# My Smart Home backend

Node.js/TypeScript API foundation. Requires Node.js 20+.

## Local development
```bash
cd backend
npm install
cp .env.example .env
# Edit .env locally; never commit a real token.
npm run dev
```

Set HA_URL and HA_TOKEN in the local .env file. The server binds to 127.0.0.1 by default.

## Endpoints
- GET /api/health
- GET /api/home-assistant/status
- GET /api/home-assistant/states
- GET /api/home-assistant/states/:entityId
- POST /api/home-assistant/services/:domain/:service

Service calls are allowlisted for basic light, switch, media_player and vacuum operations. Actual device support depends on the Home Assistant integration and exposed entities.

## Deployment and security
This is an initial API foundation, not a production deployment. GitHub Pages cannot run Node.js. The intended local deployment is a Home Assistant add-on using authenticated ingress. Add-on packaging, frontend session authentication, WebSocket state updates and persistent storage remain future work. Never commit .env or expose Home Assistant tokens in frontend code. Do not expose this API port to the internet.
