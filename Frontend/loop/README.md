# LOOP - OTT Movie Discovery Platform (Frontend)

React + Tailwind frontend for LOOP, a Hotstar-style movie discovery platform.
This document covers what is built, how the frontend talks to the backend, and what the backend team needs to provide.

## 1. Tech Stack

| Area      | Library          |
| --------- | ---------------- |
| Framework | React (Vite)     |
| Styling   | Tailwind CSS v4  |
| Routing   | react-router-dom |
| HTTP      | axios            |
| Animation | framer-motion    |
| Icons     | lucide-react     |

## 2. Run Locally

```bash
npm install
npm run dev
```

Create a `.env` file (see `.env.example`):

```
VITE_API_BASE_URL=http://localhost:8080/api
VITE_ASSET_BASE_URL=http://localhost:8080
VITE_USE_MOCK=true
```

| Variable              | Purpose                                                                   |
| --------------------- | ------------------------------------------------------------------------- |
| `VITE_API_BASE_URL`   | Base URL of the Spring Boot REST API                                      |
| `VITE_ASSET_BASE_URL` | Base URL used when the API returns image/video paths instead of full URLs |
| `VITE_USE_MOCK`       | `true` = use local mock data, `false` = call the real backend             |

To connect to the real backend, set `VITE_USE_MOCK=false` and restart `npm run dev`.

## 3. What Is Built

- Dark Luxury Gold theme (default) and Light Cream Bronze theme, saved in `localStorage`.
- Floating bottom dock navigation (always visible) with theme toggle and profile switcher.
- Profiles with age-based content rules (see section 6).
- Home page: hero banner (auto-changes every 6 seconds, click opens details), Trending Now, Recently Added, Recommended For You and genre rows.
- Each row shows 12 titles, a "Show more" tile expands it to 35, "View All" opens `/browse/:collection` with the full grid.
- Movie card with hover preview popup (background blurs while it is open).
- Movie detail modal: banner, 20 second preview player, More Like This, Details tab.
- Skeleton loading for hero, rows and cards, plus a title placeholder while a poster is loading.
- Watchlist (stored per profile in `localStorage` for now).

Not built yet: Movies, Web Series, TV Shows, Categories, Search and Watchlist pages (placeholders exist), authentication screens, and real backend integration.

## 4. Project Structure

```
loop/
├── public/                  static files (posters, banners, previews for mock mode)
├── .env / .env.example
└── src/
    ├── api/
    │   ├── config.js        the only place with backend URLs
    │   ├── client.js        axios instance
    │   ├── endpoints.js     all endpoint paths
    │   └── services/
    │       └── movieService.js
    ├── components/
    │   ├── common/          SmartImage, ScrollRow
    │   ├── layout/          AppLayout, Sidebar, DockItem, ProfileSwitcher
    │   └── movies/          HeroBanner, MovieCarousel, MovieCard, MovieHoverPreview,
    │                        MovieGrid, MovieDetailModal, skeleton components
    ├── constants/           certificates, navigation, roles, storage keys
    ├── context/             Theme, Profile, Movies, Watchlist, MovieModal
    ├── data/                mockMovies.js, mockExtraMovies.js
    ├── hooks/               useMovies
    ├── pages/               HomePage, BrowsePage, PlaceholderPage
    ├── routes/              AppRoutes
    ├── utils/               assetUrl, contentFilter, movieFormat, movieSections
    ├── App.jsx
    ├── main.jsx
    └── index.css            theme colors (CSS variables)
```

## 5. Backend Integration

### 5.1 Where the backend URL lives

Only `src/api/config.js` (values come from `.env`). If the backend URL changes, update `.env` only. No other file contains a URL.

### 5.2 Files the backend team should read

| File                               | Why                                         |
| ---------------------------------- | ------------------------------------------- |
| `src/api/config.js`                | Base URL and asset URL handling             |
| `src/api/endpoints.js`             | Every endpoint path the frontend calls      |
| `src/api/services/movieService.js` | How responses are consumed                  |
| `src/data/mockMovies.js`           | Sample of the exact movie object shape      |
| `src/constants/certificates.js`    | Allowed certificate values and minimum ages |
| `src/utils/contentFilter.js`       | Age and kids filtering rules                |
| `src/utils/assetUrl.js`            | How image and video paths are resolved      |

### 5.3 Endpoints used by the frontend

| Method | Path                            | Used for                     | Status                              |
| ------ | ------------------------------- | ---------------------------- | ----------------------------------- |
| GET    | `/movies`                       | All movies, series and shows | In use                              |
| GET    | `/movies/{id}`                  | Single title                 | Defined, not used yet               |
| GET    | `/movies/search`                | Search                       | Defined, not used yet               |
| GET    | `/movies/trending`              | Trending                     | Defined, not used yet               |
| POST   | `/auth/login`, `/auth/register` | Authentication               | Defined, handled by the auth module |

### 5.4 `GET /movies` response

Return a plain JSON array (not wrapped in another object). If the backend wraps it, tell the frontend team and only `movieService.js` will change.

```json
[
  {
    "id": "m1",
    "title": "Mayookha",
    "type": "movie",
    "certificate": "U/A",
    "kids": false,
    "year": 2026,
    "duration": "2h 2m",
    "genres": ["Thriller", "Drama"],
    "languages": ["Tamil", "Hindi"],
    "rating": 7.5,
    "director": "Arun Prakash",
    "cast": ["Vikram Raj", "Meera Nair"],
    "description": "Short synopsis of the title.",
    "poster": "/uploads/posters/mayookha.jpg",
    "banner": "/uploads/banners/mayookha.jpg",
    "previewUrl": "/uploads/previews/mayookha.mp4",
    "trending": true,
    "addedAt": "2026-11-20"
  }
]
```

| Field         | Type     | Rules                                                                   |
| ------------- | -------- | ----------------------------------------------------------------------- |
| `id`          | string   | Unique                                                                  |
| `title`       | string   |                                                                         |
| `type`        | string   | `movie`, `series` or `show`                                             |
| `certificate` | string   | Exactly one of `U`, `U/A`, `A`, `R`                                     |
| `kids`        | boolean  | `true` only for kids content (cartoons, kids shows)                     |
| `year`        | number   | Release year                                                            |
| `duration`    | string   | Movies like `2h 2m`, series and shows like `8 Episodes`                 |
| `genres`      | string[] | At least one. Genre rows and More Like This are built from this         |
| `languages`   | string[] | At least one                                                            |
| `rating`      | number   | IMDb style, one decimal                                                 |
| `director`    | string   |                                                                         |
| `cast`        | string[] |                                                                         |
| `description` | string   | Keep it to 2 or 3 lines                                                 |
| `poster`      | string   | Image URL or path, see 5.5                                              |
| `banner`      | string   | Image URL or path, see 5.5                                              |
| `previewUrl`  | string   | Video URL or path of the ~20 second clip. Empty string if there is none |
| `trending`    | boolean  | Used for Trending Now and the hero                                      |
| `addedAt`     | string   | `YYYY-MM-DD`, used for Recently Added                                   |

The frontend currently builds Trending, Recently Added, Recommended and genre rows from this single list (sorting by `rating` and `addedAt`). Backend only needs to return the full list.

### 5.5 Images and video (stored in DB)

`poster`, `banner` and `previewUrl` can be either:

- a full URL, for example `https://cdn.example.com/posters/a.jpg`, or
- a path, for example `/uploads/posters/a.jpg`. The frontend adds `VITE_ASSET_BASE_URL` in front of it.

Image guidelines:

| Image        | Ratio      | Recommended size      | Notes                                            |
| ------------ | ---------- | --------------------- | ------------------------------------------------ |
| `poster`     | 2:3        | 400 x 600             | The movie title must be part of the poster image |
| `banner`     | about 16:9 | 1600 x 700            | Used for the hero, hover popup and detail modal  |
| `previewUrl` | video      | mp4, about 20 seconds | Played in the detail modal                       |

If images are stored as DB blobs, expose them through a URL (for example `GET /api/movies/{id}/poster`) and return that URL in the fields above.

### 5.6 Other backend notes

- Enable CORS for `http://localhost:5173`.
- Content filtering by age is currently done in the frontend (`contentFilter.js`). Backend should also enforce it later, because the frontend alone is not secure.
- Profiles (`id`, `name`, `age`, `isKids`) and watchlist are stored in `localStorage` for now. Profile and watchlist APIs will be agreed with the backend lead later.
- On API failure the home page shows "Could not load movies. Please try again."

## 6. Profiles and Content Rules (RBAC)

Roles are derived from the profile: kids profile is `KIDS`, age 18 and above is `ADULT`, otherwise `TEEN`.

| Certificate | Minimum age |
| ----------- | ----------- |
| U           | 0           |
| U/A         | 13          |
| A           | 18          |
| R           | 18          |

- Adult and Teen profiles see every title whose certificate minimum age is at or below the profile age.
- Kids profile sees only titles with `kids: true` and certificate `U`.
- Sidebar items change by role. Kids get Home, Search, Cartoons, Kids Shows and Watchlist. Defined in `src/constants/navigation.js`.

## 7. Changing Images (Mock Mode)

While `VITE_USE_MOCK=true`, images come from the mock files.

1. Put your files in `public/posters/`, `public/banners/` and `public/previews/`.
2. Open `src/data/mockMovies.js` and update the movie entry:

```js
poster: '/posters/mayookha.jpg',
banner: '/banners/mayookha.jpg',
previewUrl: '/previews/mayookha.mp4',
```

3. `src/data/mockExtraMovies.js` generates the extra sample titles. Its `poster()` and `banner()` helpers at the top produce placeholder images; replace them or set `poster` and `banner` on individual entries.

Where each image is used:

| Field        | Shown in                                                      |
| ------------ | ------------------------------------------------------------- |
| `poster`     | Movie cards in rows and grids                                 |
| `banner`     | Hero banner, hover popup, detail modal, More Like This banner |
| `previewUrl` | Preview player in the detail modal                            |

In real mode (`VITE_USE_MOCK=false`) all images come from the API fields, so no frontend file needs to change.

## 8. Git Workflow

Work on the feature branch, commit with meaningful messages and open a Pull Request to the frontend lead.
