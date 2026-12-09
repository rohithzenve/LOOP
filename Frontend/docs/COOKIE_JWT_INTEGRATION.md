# LOOP cookie-based authentication integration

## Frontend behaviour

- Login does not send a `rememberMe` field.
- Axios is configured with `withCredentials: true`.
- React never reads, writes, or stores the authentication cookie.
- The browser sends the HttpOnly cookie on eligible requests.
- No access token or refresh token is stored in `localStorage` or `sessionStorage`.
- `getCurrentUser()` and `logout()` are provided in `authService.js`.

## Required backend behaviour

The frontend cannot enforce cookie security. Spring Boot must:

1. Issue the authentication cookie as `HttpOnly`.
2. Use `Secure=true` in HTTPS production.
3. Set an appropriate `SameSite` policy for the deployed frontend/backend origins.
4. Use a session cookie (no persistent Max-Age) for the current no-Remember-Me decision.
5. Enforce access-token expiry and refresh-token expiry server-side.
6. Rotate refresh tokens and revoke the previous token on refresh.
7. Revoke the active refresh-token family/session on logout and clear the cookie.
8. Return generic authentication errors and rate-limit login/OTP endpoints.
9. Configure CORS with exact allowed frontend origins and `allowCredentials(true)`. Never combine credentialed CORS with `allowedOrigins("*")`.

## Endpoint mapping requiring backend confirmation

The supplied endpoint list states:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/password/forgot`
- `POST /api/password/verify-otp`
- `POST /api/password/reset`
- `GET /api/social/google` (browser redirect)
- `GET/POST /api/profiles` as applicable

The frontend `docs/API_CONTRACT.md` previously described `/auth/forgot-password`, `/auth/verify-otp`, `/auth/reset-password`, and `/auth/google`. Those paths conflict with the separately supplied endpoint list. `src/api/endpoints.js` currently follows the separately supplied endpoint list for Google and password routes. Confirm actual Spring controller mappings before deployment.

The frontend contract also documents `GET /auth/me` and `POST /auth/logout`; these are configured but must exist in the backend.

## Local development

Set:
```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Use the exact frontend origin (normally `http://localhost:5173`) in backend CORS configuration. Restart Vite after changing `.env`.
