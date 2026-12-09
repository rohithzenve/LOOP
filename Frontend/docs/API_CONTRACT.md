# LOOP API Contract (Auth)

Frontend: React (Vite), runs on `http://localhost:5173`
Backend: Java Spring Boot

Paths are defined in the frontend file `src/api/endpoints.js`. If a path changes on the backend, tell the frontend team so that one file is updated.

## 1. Common rules

| Item | Rule |
|---|---|
| Base URL | `API_BASE_URL` in frontend config, for example `http://localhost:8080/api` |
| Format | JSON, camelCase field names |
| Auth | HttpOnly cookie. Do not return the token in the response body |
| Error body | Always `{ "message": "readable text" }`. The frontend shows this text directly to the user |
| Requests | Frontend sends every request with `credentials: "include"` |

### Cookie

Cookie name is up to the backend (example: `loop_token`).

| Setting | Value |
|---|---|
| HttpOnly | true |
| Path | / |
| Secure | true in production, false on localhost |
| SameSite | Lax (use None + Secure only if frontend and backend are on different domains) |
| Max-Age | No Remember Me option: do not set Max-Age (session cookie). Enforce expiry and revocation server-side because browsers may restore session cookies. |

Spring Boot example:

```java
ResponseCookie.ResponseCookieBuilder builder = ResponseCookie
        .from("loop_token", token)
        .httpOnly(true)
        .secure(false)
        .path("/")
        .sameSite("Lax");

// No Max-Age: session cookie

response.addHeader(HttpHeaders.SET_COOKIE, builder.build().toString());
```

### CORS (required, otherwise the cookie is rejected)

`allowedOrigins("*")` does not work with cookies. The exact frontend origin and `allowCredentials(true)` are required.

```java
@Bean
public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration config = new CorsConfiguration();
    config.setAllowedOrigins(List.of("http://localhost:5173"));
    config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
    config.setAllowedHeaders(List.of("*"));
    config.setAllowCredentials(true);

    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/**", config);
    return source;
}
```

If Spring Security is used, enable it with `http.cors(Customizer.withDefaults())`.

## 2. Endpoints

### POST /auth/register

Request:

```json
{
  "fullName": "Chandra Soodan",
  "email": "chandra@gmail.com",
  "mobile": "9876543210",
  "password": "Abc@1234"
}
```

| Case | Status | Response |
|---|---|---|
| Success | 201 | Set login cookie (user is logged in right after register). Body: `{ "id", "fullName", "email" }` |
| Email already registered | 409 | `{ "message": "Email already registered" }` |
| Mobile already registered | 409 | `{ "message": "Mobile number already registered" }` |
| Validation failed | 400 | `{ "message": "..." }` |

Validation (frontend checks too, but the backend must check again):

| Field | Rule |
|---|---|
| fullName | 2 to 50 characters. Letters, space, `.`, `'`, `-` only |
| email | Valid format. Store in lowercase |
| mobile | Regex `^[6-9][0-9]{9}$` (10 digits, without +91) |
| password | Minimum 8 characters, one uppercase, one lowercase, one number, one special character. Store hashed (BCrypt) |

### POST /auth/login

Request:

```json
{
  "email": "chandra@gmail.com",
  "password": "Abc@1234"
}
```

| Case | Status | Response |
|---|---|---|
| Success | 200 | Set a session cookie (no persistent Remember Me behaviour). Body: `{ "id", "fullName", "email" }` |
| Wrong email or password | 401 | `{ "message": "Invalid email or password" }` (same message for both cases) |
| Too many failed attempts (example 5) | 429 | `{ "message": "Too many attempts. Try again later" }` |

### GET /auth/google

Browser is redirected here (`window.location.href`, not fetch). Redirect the user to Google sign-in.

Callback after Google sign-in:

- Email exists: log in to that account. Email does not exist: create a new account.
- Set the cookie and redirect to `http://localhost:5173/my-space`.
- On failure redirect to `http://localhost:5173/login`.

### POST /auth/forgot-password

Request: `{ "email": "chandra@gmail.com" }`

| Case | Status | Response |
|---|---|---|
| Any email (registered or not) | 200 | `{ "message": "If this email is registered, a code has been sent" }` |

- Return the same 200 response even when the email is not registered, so nobody can find out which emails have accounts. Send the mail only if the account exists.
- Generate a 6 digit OTP and email it (JavaMailSender or any mail service).

### POST /auth/verify-otp

Request: `{ "email": "chandra@gmail.com", "otp": "482913" }`

| Case | Status | Response |
|---|---|---|
| Correct | 200 | `{ "message": "Verified" }` |
| Wrong or expired | 400 | `{ "message": "Invalid or expired code" }` |

### POST /auth/reset-password

Request:

```json
{
  "email": "chandran@gmail.com",
  "otp": "482913",
  "newPassword": "Xyz@5678"
}
```

| Case | Status | Response |
|---|---|---|
| Success | 200 | `{ "message": "Password updated" }`. Do not log the user in. Frontend sends the user to the login page |
| Wrong or expired OTP | 400 | `{ "message": "Invalid or expired code" }` |
| Weak password | 400 | `{ "message": "..." }` |

- Verify the OTP again here. Do not trust that verify-otp was called first.
- Same password rules as register. Hash before saving.
- Invalidate the OTP after a successful reset.

### OTP rules

- Expires in 10 minutes.
- Store the OTP hashed, not as plain text.
- Maximum 5 wrong attempts, after that the OTP is invalid.
- A new OTP invalidates the previous one.
- Resend limit: 1 per 30 seconds and 5 per hour per email (frontend shows a 30 second timer, backend must enforce it too).

## 3. Needed next (frontend not connected yet)

### POST /auth/logout

Clear the cookie (set Max-Age 0). Response 200.

### GET /auth/me

Cookie valid: 200 with `{ "id", "fullName", "email" }`. Otherwise 401.
Frontend uses it to check whether the user is logged in after a page refresh.

### Profiles (account has many profiles, maximum 5)

An account and a profile are different. Account = login identity. Profile = who is watching (name, age, kids).

| Endpoint | Request | Notes |
|---|---|---|
| GET /profiles | none | Profiles of the logged in account |
| POST /profiles | `{ "name", "age", "isKids" }` | Reject when the account already has 5 profiles |
| DELETE /profiles/{id} | none | Only the owner account can delete |

### GET /movies

Content must be filtered on the backend using the selected profile (frontend filtering is only for display):

- Kids profile: only content with `kids = true` and certificate `U`.
- Other profiles: certificates allowed by profile age (`U`, `U/A`, `A`, `R`).

## 4. Security checklist

- Hash passwords with BCrypt. Never log passwords or OTPs.
- Same error message for wrong email and wrong password.
- Same response for forgot-password whether the email exists or not.
- Rate limit login, forgot-password and verify-otp.
- Validate everything on the backend again. Frontend validation can be bypassed.

## Endpoint discrepancy note

The separately supplied backend endpoint document lists password routes under `/password/*` and Google login under `/social/google`. This document's earlier examples use `/auth/*`. The frontend endpoint registry follows the separately supplied endpoint list for those routes. Confirm the actual Spring controller mappings before deployment.
