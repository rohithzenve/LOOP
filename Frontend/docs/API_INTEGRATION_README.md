# LOOP frontend API integration status

## Configuration

- Base URL: `VITE_API_BASE_URL` in `.env`
- Asset base URL: `VITE_ASSET_BASE_URL`
- Mock mode: `VITE_USE_MOCK=true|false`
- Axios instance: `src/api/client.js`
- Endpoint registry: `src/api/endpoints.js`
- Movie mapper: `src/api/mappers/movieMapper.js`

All Axios requests use `withCredentials: true`. Do not add bearer tokens or read the HttpOnly cookie in React.

## Implemented service modules

| Service | Supported operations in this frontend |
|---|---|
| authService | register, login, forgot OTP, verify OTP, reset password, current user, logout, Google redirect URL |
| movieService | home list, view-more catalogue, details, preview, genre, language, filters, genres, languages |
| searchService | query, fuzzy query, ID, filters, starts-with, trending, latest, history |
| watchlistService | GET watchlist |
| preferenceService | GET preferences |
| recentlyViewedService | GET recently viewed |
| recommendationService | GET recommendations |
| profileService | GET, create, delete profiles |

## Backend endpoints from supplied documents

### Movie catalogue
- `GET /banner-movies/home`
- `GET /banner-movies/view-more`
- `GET /banner-movies?q={query}`
- `GET /banner-movies?language={language}`
- `GET /banner-movies?sort={sort}`
- `GET /banner-movies?size={size}&page={page}`
- `GET /banner-movies/genre/{genre}`
- `GET /banner-movies/{id}`
- `GET /banner-movies/{id}/preview`
- `GET /banner-movies/languages`
- `GET /banner-movies/genres`

### Search
- `GET /search/{movieId}`
- `GET /search/start={letter}`
- `GET /search?q={query}`
- `GET /search?genre={genre}&sort=year`
- `GET /search?yearFrom={year}&yearTo={year}`
- `GET /search/trending`
- `GET /search/latest`
- `GET /search/latest?by=year&size={size}`
- `GET /search/fuzzy?q={query}`
- `GET /search/history/{userId}`

### User features
- `GET /watchlist/{userId}`
- `GET /preferences/{userId}`
- `GET /recently-viewed/{userId}`
- `GET /recommendations/{userId}`
- `GET /profiles`
- `POST /profiles`
- `DELETE /profiles/{id}` (documented in the frontend API contract; verify controller)

### Authentication
- `POST /auth/register`
- `POST /auth/login`
- `POST /password/forgot`
- `POST /password/verify-otp`
- `POST /password/reset`
- Google browser redirect: `/social/google`
- `GET /auth/me` and `POST /auth/logout` are in the frontend contract and require backend confirmation.

## Important contract gaps

The supplied endpoint documents mostly list URLs and do not define response schemas, all HTTP methods, or mutation payloads.

- Watchlist add/remove endpoints were not supplied. The service intentionally exposes only GET.
- Recently-viewed write endpoint was not supplied. The service intentionally exposes only GET.
- Preference update endpoint was not supplied. The service intentionally exposes only GET.
- Recommendation service exposes the documented GET only.
- Search history write semantics are not documented.
- The current ProfileContext and WatchlistContext still use localStorage. The service modules are prepared, but contexts are not switched to backend persistence until authenticated account/profile ownership and write contracts are confirmed.
- No refresh endpoint path was present in the supplied endpoint list. Do not invent one; confirm the Spring Security refresh contract.

## Response mapping

Movie list services accept a JSON array or a response object containing `content`, `data`, or `movies`. Individual movie responses are passed through `normalizeMovie()`.

If the backend returns another shape, update the mapper only after inspecting a real response.

## Run

```bash
npm install
cp env.example .env
npm run dev
```

For backend integration, set `VITE_USE_MOCK=false` and restart Vite.
