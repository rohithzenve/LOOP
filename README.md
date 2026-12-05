# LOOP – OTT Movie Discovery Platform

## 1. Project Overview

LOOP is an OTT Platform.

## 2. Project Objectives

- Develop a modern OTT-style movie discovery platform.
- Provide a responsive and user-friendly interface.
- Display movie information, posters, and descriptions.
- Organize movies based on genres, languages, and categories.
- Develop individual movie detail pages.
- Implement movie search and filtering functionality.
- Display short movie preview clips (approximately 20 seconds).
- Implement user authentication and profile management.
- Implement email OTP verification for password recovery.
- Provide personalized movie discovery features.
- Maintain a modular and scalable application architecture.

---

## 3. Core Features and Functionalities

### 3.1 Home Page

The home page serves as the primary entry point for users to discover movies.

**Features:**

- Navigation bar with essential menu options.
- Featured movie section.
- Trending movies.
- Recently added movies.
- Recommended movies.
- Category-based movie collections.
- Movie banners and promotional sections.

### 3.2 Movie Listing and Discovery

This section allows users to browse and discover available movies.

**Features:**

- Display movies in grid and carousel layouts.
- Movie posters and titles.
- Release year and duration.
- Genre and language information.
- Search movies by title.
- Filter movies by genre and language.
- Sort movies based on release date or popularity.

### 3.3 Movie Details Page

Every movie will have an individual details page displaying complete information about the selected movie.

**Movie details include:**

- Movie title.
- Movie poster and banner.
- Movie description or synopsis.
- Release date and year.
- Movie duration.
- Genre.
- Language.
- Cast and crew.
- Director.
- Movie rating.
- Short movie preview clip (approximately 20 seconds).

### 3.4 Movie Preview

This section allows users to watch short clips related to movies.

**Features:**

- Display movie-related preview clips.
- Approximately 20-second video clips.
- Play and pause controls.
- Volume control.
- Full-screen preview support where appropriate.
- Preview clips associated with their respective movie details.

**Note:** These clips are intended only for promotional and preview purposes. Full-length movie streaming is not included in the current development phase.

### 3.5 User Authentication and Profile Management

This module provides user account interfaces and authentication functionality.

**Features:**

- User registration.
- User login and logout.
- Forgot password.
- Email OTP verification for password recovery.
- Password reset.
- User profile management.

#### 3.5.1 User Registration Flow

1. User opens the registration page.
2. User enters the required details:
   - Full name.
   - Email address.
   - Password.
   - Confirm password.
3. React validates the input fields.
4. Registration details are sent to the Spring Boot REST API.
5. Backend validates the data and checks whether the email address already exists in MySQL.
6. Password is securely hashed before storing it.
7. User account is created in MySQL.
8. User receives registration success confirmation.
9. User can proceed to the login page.

The account-creation form is available at `/signin` and posts JSON to
`POST /api/auth/register` (the frontend API base URL includes `/api`). A successful
request returns HTTP `201`; invalid input returns `400`, and an existing email
returns `409`. The Spring Boot service normalizes email addresses, enforces a
unique database constraint, and stores passwords as BCrypt hashes.

The login form posts to `POST /api/auth/login`. Valid credentials return a
one-hour signed Bearer token; invalid credentials return `401`. Configure
`APP_JWT_SECRET` as a Base64-encoded random key of at least 32 bytes. The
frontend keeps the access token in session storage and attaches it to API
requests.

Configure the backend database with `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD`.
The defaults target a local MySQL database named `loop`; Hibernate creates or
updates the account table when the backend starts. Set `APP_CORS_ALLOWED_ORIGIN`
when the frontend is served from a different origin than `http://localhost:5173`.

Password-recovery code requests use `POST /api/auth/password-reset/request`;
verification uses `POST /api/auth/password-reset/verify` with the email and
six-digit code; completing a reset uses `POST /api/auth/password-reset/complete`
with the email, one-time reset token, and new password.
Configure SMTP with `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`,
and `MAIL_FROM`, then set `PASSWORD_RESET_EMAIL_ENABLED=true`. Keep provider
credentials in environment variables; do not commit them. The endpoint returns
a generic response for registered and unregistered addresses and enforces a
60-second resend cooldown. Codes expire after 10 minutes, are stored hashed in
memory, and are invalidated after successful verification or five failed attempts.
Successful verification issues a one-time reset token that expires after 10 minutes.

On Windows, start the backend from PowerShell after setting a signing key and
your local MySQL credentials:

```powershell
$secretBytes = New-Object byte[] 32
[System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($secretBytes)
$env:APP_JWT_SECRET = [Convert]::ToBase64String($secretBytes)
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "<your MySQL password>"
Set-Location Backend
.\mvnw.cmd spring-boot:run
```

#### 3.5.2 User Login Flow

1. User opens the login page.
2. User enters their registered email and password.
3. React sends login credentials to the Spring Boot API.
4. Backend retrieves the corresponding user record from MySQL.
5. Backend verifies the password against the stored password hash.
6. If credentials are valid, an authentication token is generated.
7. Token is returned to the frontend.
8. User is redirected to the home page.
9. Protected pages and APIs require valid authentication.

#### 3.5.3 Forgot Password – Email OTP Flow

1. User clicks the Forgot Password option.
2. User enters their registered email address.
3. React sends the email address to the backend.
4. Backend checks the account and initiates password recovery.
5. A time-limited OTP is generated.
6. OTP is sent to the registered email address.
7. User enters the received OTP.
8. Frontend sends the email address and OTP to the backend for verification.
9. Backend validates the OTP, its expiration, and its usage status.
10. If verification succeeds, the user is allowed to reset their password.

#### 3.5.4 Password Reset Flow

1. User enters a new password.
2. User confirms the new password.
3. Frontend validates the password fields.
4. New password is sent to the backend using the verified password-reset flow.
5. Backend validates the reset authorization.
6. Password is securely hashed.
7. Updated password is stored in MySQL.
8. Previously issued reset authorization is invalidated.
9. User receives password reset success confirmation.
10. User can log in using the new password.

#### 3.5.5 User Profile Management Flow

1. Authenticated user opens the profile page.
2. Frontend requests user profile information from the backend.
3. Backend validates the authentication token.
4. User details are retrieved from MySQL.
5. Profile information is displayed in React.
6. User can update editable profile details.
7. Updated information is sent to the backend.
8. Backend validates and updates the user record in MySQL.
9. Updated profile information is returned to the frontend.

#### 3.5.6 User Logout Flow

1. User clicks the Logout option.
2. Frontend initiates the logout process.
3. Authentication credentials or tokens are invalidated according to the authentication strategy.
4. User session is cleared.
5. User is redirected to the login page.

#### 3.5.7 Security Considerations

- Store passwords using a secure password hashing algorithm BCrypt.
- Never store passwords in plain text.
- OTPs must have an expiration time and single-use validation.
- Apply rate limiting to login and OTP requests.
- Protect profile APIs using authentication and authorization.
- Do not expose sensitive user information through API responses.
- Use HTTPS for communication between frontend and backend.
- Store authentication tokens securely and implement appropriate expiration and invalidation mechanisms.
- Password reset authorization must be separate from normal user authentication.

### 3.6 User Personalization

This module provides personalized movie discovery features.

**Features:**

- Add movies to watchlist.
- Remove movies from watchlist.
- Recently viewed movies.
- User-specific movie preferences.
- Personalized movie recommendations.

---

## 4. Technology Stack

| Layer             | Technology       |
| ----------------- | ---------------- |
| Frontend          | React.js         |
| Backend           | Java Spring Boot |
| Database          | MySQL            |
| Styling           | Tailwind CSS     |
| API Communication | REST API         |

## 5. Team Structure and Responsibilities

The development team consists of six members, divided into two teams.

- Frontend Development Team – 3 Members
- Backend Development Team – 3 Members

### 5.1 Frontend Development Team

| Member        | Designation        | Responsibilities                                                                                                                                                           |
| ------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chandrasoodan | Frontend Developer | Develop movie listing pages, movie cards, category sections, movie grids, and carousel components.                                                                         |
| Pionia        | Frontend Developer | Develop user authentication interfaces, including registration, login, forgot password, password reset, and user profile pages.                                            |
| Rohith        | Frontend Lead      | Define frontend architecture, manage application routing, develop shared components, integrate modules, conduct code reviews, and coordinate overall frontend development. |

## 5.2 Backend Development Team

| Member    | Designation       | Responsibilities                                                                                                                                                               |
| --------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| JaySurya  | Backend Lead      | Define the backend architecture, establish API standards, coordinate backend development, manage module integration, conduct code reviews, and oversee backend implementation. |
| Muralli   | Backend Developer | Develop authentication and user management APIs, including user registration, login, forgot password, email OTP verification, password reset, and profile management.          |
| Hariharan | Backend Developer | Develop movie-related APIs, manage movie metadata, categories, movie preview clip information, and integrate preview-related backend functionality.                            |

---

## 6. Team Coordination and Integration

The frontend and backend teams must coordinate throughout the development process to ensure smooth integration and consistent application functionality.

### 6.1 Frontend Team Responsibilities

- Develop user interface components and frontend modules.
- Integrate frontend components with backend REST APIs.
- Ensure responsive design and consistent UI implementation.
- Coordinate with the backend team regarding API requirements.

### 6.2 Backend Team Responsibilities

- Develop and maintain REST APIs.
- Implement business logic and database operations.
- Provide API documentation and request/response specifications.
- Ensure proper API validation and error handling.
- Coordinate with the frontend team during integration.

### 6.3 Frontend Lead Responsibilities

- Coordinate frontend development activities.
- Define frontend architecture and coding standards.
- Manage frontend module integration.
- Communicate API integration requirements to the backend lead.
- Review frontend code and monitor development progress.

### 6.4 Backend Lead Responsibilities

- Coordinate backend development activities.
- Define backend architecture and API standards.
- Manage backend module integration.
- Provide API specifications to the frontend team.
- Review backend code and monitor development progress.

### 6.5 Cross-Team Coordination

Both frontend and backend leads must coordinate regularly to:

- Discuss API contracts and data formats.
- Resolve integration issues.
- Review module development progress.
- Coordinate changes to shared functionalities.
- Ensure compatibility between frontend and backend implementations.

---

## 7. Development Guidelines

All team members must follow the development guidelines to maintain code quality, consistency, and smooth collaboration.

### 7.1 Project Structure and Coding Standards

- Follow the agreed project folder structure.
- Follow consistent naming conventions.
- Develop reusable and modular components.
- Maintain clean, readable, and maintainable code.
- Follow the established coding standards for each technology.

### 7.2 Version Control and Collaboration

- Use Git and GitHub for source code management.
- Create separate feature branches for individual modules.
- Commit changes with meaningful commit messages.
- Coordinate with team members before modifying shared modules.
- Review and integrate code through Pull Requests.

### 7.3 Development and Integration

- Maintain regular communication between frontend and backend teams.
- Test individual modules before integration.
- Coordinate API changes between both teams.
- Document APIs and important implementation decisions.
- Verify frontend and backend compatibility during integration.

### 7.4 Security and Configuration

- Follow secure coding practices for authentication and user data.
- Never store passwords in plain text.
- Use environment variables for sensitive configuration values.
- Avoid committing credentials, API keys, and other sensitive information to GitHub.
- Implement proper API validation and error handling.

### 7.5 API Standards

- Follow consistent REST API naming conventions.
- Maintain standardized API request and response formats.
- Use appropriate HTTP methods and status codes.
- Document API endpoints, request parameters, and response structures.
- Ensure proper communication between frontend and backend services.
