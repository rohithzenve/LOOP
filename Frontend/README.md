# LOOP — OTT discovery frontend

React + Vite frontend for LOOP. The existing cinematic UI and mock catalogue are retained; API integration is organized into feature services.

## Requirements

- Node.js compatible with the Vite version in `package.json`
- npm
- Spring Boot API (optional while using mock mode)

## Setup

```bash
npm install
cp env.example .env
npm run dev
```

On Windows PowerShell:
```powershell
Copy-Item env.example .env
npm install
npm run dev
```

Configure `.env`:
```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_ASSET_BASE_URL=http://localhost:8080
VITE_USE_MOCK=true
```

Set `VITE_USE_MOCK=false` to call the backend. Restart Vite after changing environment variables.

## Frontend architecture

```text
src/
├── api/
│   ├── client.js
│   ├── config.js
│   ├── endpoints.js
│   ├── mappers/movieMapper.js
│   └── services/
│       ├── authService.js
│       ├── movieService.js
│       ├── searchService.js
│       ├── watchlistService.js
│       ├── preferenceService.js
│       ├── recentlyViewedService.js
│       ├── recommendationService.js
│       └── profileService.js
├── components/
├── context/
├── data/
├── hooks/
├── pages/
├── routes/
└── utils/
```

API calls belong in `src/api/services`. UI components should not construct API URLs or make ad-hoc requests.

## Authentication

- Axios sends cookies with `withCredentials: true`.
- Authentication cookies must be HttpOnly.
- No Remember Me option is sent.
- Frontend does not read or store access/refresh tokens.
- Backend must enforce token expiry, refresh-token rotation/revocation, logout and CORS.

Read `docs/COOKIE_JWT_INTEGRATION.md`.

## Integration notes

Read `docs/API_INTEGRATION_README.md` for endpoint mappings and known contract gaps. The supplied endpoint documents do not define every request/response schema. Watchlist, profile, preference and recently-viewed contexts have not been silently switched from local persistence where the backend write contract is missing.

## Checks

```bash
npm run lint
npm run build
```

If a command fails, inspect the first reported error. Do not assume the API server is running just because Vite starts.
