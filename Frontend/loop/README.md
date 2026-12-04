# LOOP - OTT Movie Discovery Platform (Frontend)

React + Tailwind frontend for LOOP, a Hotstar-style movie discovery platform.
This document explains what is built, how the frontend talks to the backend, and what the backend team needs to provide.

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

| Variable              | Purpose                                                                                |
| --------------------- | -------------------------------------------------------------------------------------- |
| `VITE_API_BASE_URL`   | Base URL of the Spring Boot REST API                                                   |
| `VITE_ASSET_BASE_URL` | Base URL added in front of image paths when the API returns paths instead of full URLs |
| `VITE_USE_MOCK`       | `true` = use local mock data, `false` = call the real backend                          |

To connect to the real backend, set `VITE_USE_MOCK=false` and restart `npm run dev`.

## 3. What Is Built

- Dark Luxury Gold theme (default) and Light Cream Bronze theme. The selected theme is saved in `localStorage`.
- Floating bottom navigation dock (always visible) with theme toggle and profile switcher. Menu items change by profile role.
- Profiles with age-based content rules (see section 6).
- Home page:
  - Hero banner that changes every 6 seconds (pauses on hover). Clicking it opens the details modal. Thumbnails (dots on mobile) switch the title.
  - Rows: Trending Now, Recently Added, Recommended For You and genre rows.
  - Each row shows 12 titles. A "Show more" tile expands it to 35. "View All" opens `/browse/:collection` with the full grid (maximum 6 columns).
- Movie card (poster only). Hovering shows a popup with banner, Play, Watchlist and Details buttons, rating, certificate, year, duration, genres and description. The background dims and blurs slightly while the popup is open.
- Movie detail modal: banner, Play button (placeholder, no video playback yet), watchlist button, More Like This tab and Details tab. Scrolls without a visible scrollbar.
- Skeleton loading for the hero, rows and cards. While a poster or banner is loading (or fails), the card shows the movie title as a placeholder.
- Watchlist, stored per profile in `localStorage` for now.

There is no video in this project. Only poster and banner images are used.

Not built yet: Movies, Web Series, TV Shows, Categories, Search and Watchlist pages (placeholder pages exist), authentication screens, real backend integration.

## 4. Project Structure

```
loop/
├── public/                  static files used in mock mode (posters, banners)
├── .env / .env.example
└── src/
    ├── api/
    │   ├── config.js        the only place with backend URLs
    │   ├── client.js        axios instance
    │   ├── endpoints.js     all endpoint paths
    │   ├── mappers/
    │   │   └── movieMapper.js   converts API data to the shape the UI uses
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

| File                               | Why                                                      |
| ---------------------------------- | -------------------------------------------------------- |
| `src/api/config.js`                | Base URL and asset URL handling                          |
| `src/api/endpoints.js`             | Every endpoint path the frontend calls                   |
| `src/api/services/movieService.js` | How responses are consumed                               |
| `src/api/mappers/movieMapper.js`   | Exactly which fields are read and how they are converted |
| `src/data/mockMovies.js`           | Sample of the movie object shape                         |
| `src/constants/certificates.js`    | Allowed certificate values and minimum ages              |
| `src/utils/contentFilter.js`       | Age and kids filtering rules                             |
| `src/utils/assetUrl.js`            | How image paths are resolved                             |

### 5.3 Endpoints used by the frontend

| Method | Path                            | Used for                     | Status                              |
| ------ | ------------------------------- | ---------------------------- | ----------------------------------- |
| GET    | `/movies`                       | All movies, series and shows | In use                              |
| GET    | `/movies/{id}`                  | Single title                 | Defined, not used yet               |
| GET    | `/movies/search`                | Search                       | Defined, not used yet               |
| GET    | `/movies/trending`              | Trending                     | Defined, not used yet               |
| POST   | `/auth/login`, `/auth/register` | Authentication               | Defined, belongs to the auth module |

The home page builds Trending, Recently Added, Recommended and genre rows from the single `GET /movies` list (sorted by `rating` and `addedAt`). The backend only needs to return the full list.

### 5.4 `GET /movies` response

Return a JSON array. A Spring page object with a `content` array is also accepted.

```json
[
  {
    "id": "m1",
    "title": "Mayookha",
    "type": "movie",
    "certificate": "U/A",
    "minAge": 13,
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
    "trending": true,
    "addedAt": "2026-11-20"
  }
]
```

| Field         | Type     | Rules                                                                                            |
| ------------- | -------- | ------------------------------------------------------------------------------------------------ |
| `id`          | string   | Unique                                                                                           |
| `title`       | string   |                                                                                                  |
| `type`        | string   | `movie`, `series` or `show`                                                                      |
| `certificate` | string   | One of `U`, `U/A`, `A`, `R`. Unknown values are treated as `A` (the strictest)                   |
| `minAge`      | number   | Optional. Overrides the default minimum age of the certificate (for example `U/A 16+` gives 16)  |
| `kids`        | boolean  | `true` only for kids content (cartoons, kids shows)                                              |
| `year`        | number   | Release year                                                                                     |
| `duration`    | string   | Movies like `2h 2m`, series and shows like `8 Episodes`. ISO 8601 (`PT2H18M1S`) is also accepted |
| `genres`      | string[] | At least one. Genre rows and More Like This are built from this                                  |
| `languages`   | string[] | At least one                                                                                     |
| `rating`      | number   | IMDb style, one decimal. Use `0` or omit if unknown (the rating is then hidden)                  |
| `director`    | string   |                                                                                                  |
| `cast`        | string[] |                                                                                                  |
| `description` | string   | Keep it to 2 or 3 lines                                                                          |
| `poster`      | string   | Image URL or path, see 5.5                                                                       |
| `banner`      | string   | Image URL or path, see 5.5                                                                       |
| `trending`    | boolean  | Used for Trending Now and the hero                                                               |
| `addedAt`     | string   | `YYYY-MM-DD`, used for Recently Added                                                            |

### 5.4.1 Accepted crawler shape

The frontend also accepts the crawler format. The conversion is done in `src/api/mappers/movieMapper.js`.

| Crawler field                        | Frontend field          | Notes                                                                                                                    |
| ------------------------------------ | ----------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `thumbnail_url`                      | `poster`                | Portrait 2:3 image                                                                                                       |
| `banner_url`                         | `banner`                | Landscape 16:9 image. Falls back to the poster if missing, so please send a separate image                               |
| `content_type`                       | `type`                  | `movie`, `series` or `show`                                                                                              |
| `age_rating` (for example `U/A 13+`) | `certificate`, `minAge` | `minAge` is used for the age filter                                                                                      |
| `duration` (for example `PT2H18M1S`) | `duration`              | Shown as `2h 18m`                                                                                                        |
| `genres`, `language`                 | `genres`, `languages`   | Comma separated strings are split                                                                                        |
| `year`                               | `year`                  | String or number                                                                                                         |
| `url`                                | `id`                    | Used only when `id` is missing                                                                                           |
| `raw_ld_json.uploadDate`             | `addedAt`               | Used only when `addedAt` is missing                                                                                      |
| `channel`                            | string                  | TV channel name for shows (for example `SUN TV`). Optional. Used for the Popular TV Channels row on the TV Shows page |
| `channelLogo`                        | string                  | Channel logo image URL or path. Optional. If missing, the channel name is shown as text                                  |

Fields the crawler does not provide and the backend should add: `rating`, `trending`, `kids`.

If `kids` is missing, a title is treated as kids content when its certificate is `U` and one of its genres is Kids, Cartoon, Animation or Children.

`platform`, `url`, `crawled_at` and `raw_ld_json` are crawler metadata. The frontend ignores them, so they can be removed from the API response.

### 5.5 Images (stored in DB)

`poster` and `banner` can be either:

- a full URL, for example `https://cdn.example.com/posters/a.jpg`, or
- a path, for example `/uploads/posters/a.jpg`. The frontend adds `VITE_ASSET_BASE_URL` in front of it.

| Image    | Ratio      | Recommended size | Used in                                                                           |
| -------- | ---------- | ---------------- | --------------------------------------------------------------------------------- |
| `poster` | 2:3        | 400 x 600        | Movie cards in rows and grids. The movie title should be part of the poster image |
| `banner` | about 16:9 | 1600 x 700       | Hero banner, hover popup, detail modal                                            |

Send two separate images. Using the same image for both makes the hero banner look cropped.

If images are stored as DB blobs, expose them through a URL (for example `GET /api/movies/{id}/poster`) and return that URL in the fields above.

### 5.6 Other backend notes

- Enable CORS for `http://localhost:5173`.
- Age filtering is currently done in the frontend (`contentFilter.js`). The backend should enforce it as well later, because the frontend alone is not secure.
- Profiles (`id`, `name`, `age`, `isKids`) and the watchlist are stored in `localStorage` for now. Profile and watchlist APIs will be agreed with the backend lead later.
- If the API fails, the home page shows "Could not load movies. Please try again."
- In mock mode, loading is delayed by 700 ms on purpose to show the skeletons. The delay is not applied to the real API.

## 6. Profiles and Content Rules (RBAC)

The role is derived from the profile: a kids profile is `KIDS`, age 18 and above is `ADULT`, anything else is `TEEN`.

| Certificate | Default minimum age |
| ----------- | ------------------- |
| U           | 0                   |
| U/A         | 13                  |
| A           | 18                  |
| R           | 18                  |

- Adult and Teen profiles see every title whose minimum age (`minAge`, or the certificate default) is at or below the profile age.
- Kids profile sees only titles with `kids: true` and certificate `U`.
- The navigation items change by role. Kids get Home, Search, Cartoons, Kids Shows and Watchlist. Defined in `src/constants/navigation.js`.
- Switching the profile also closes any open details modal and reloads the filtered lists.

## 7. Changing Images (Mock Mode)

While `VITE_USE_MOCK=true`, images come from the mock files.

1. Put your files in `public/posters/` and `public/banners/`.
2. Open `src/data/mockMovies.js` and update the movie entry:

```js
poster: '/posters/mayookha.jpg',
banner: '/banners/mayookha.jpg',
```

3. `src/data/mockExtraMovies.js` generates extra sample titles. Its `poster()` and `banner()` helpers at the top produce placeholder images. Replace them, or set `poster` and `banner` on individual entries.

In real mode (`VITE_USE_MOCK=false`) all images come from the API, so no frontend file needs to change.

## 8. Git Workflow

Work on the feature branch, commit with meaningful messages and open a Pull Request to the frontend lead.
