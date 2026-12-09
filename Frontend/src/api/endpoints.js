const encode = (value) => encodeURIComponent(String(value));

export const ENDPOINTS = {
  AUTH: {
    REGISTER: "/auth/register",
    LOGIN: "/auth/login",
    GOOGLE: "/social/google",
    FORGOT_PASSWORD: "/password/forgot",
    VERIFY_OTP: "/password/verify-otp",
    RESET_PASSWORD: "/password/reset",
    ME: "/auth/me",
  },

  BANNER_MOVIES: {
    HOME: "/banner-movies/home",
    VIEW_MORE: "/banner-movies/view-more",
    LIST: "/banner-movies",
    DETAIL: (id) => `/banner-movies/${encode(id)}`,
    PREVIEW: (id) => `/banner-movies/${encode(id)}/preview`,
    GENRE: (genre) => `/banner-movies/genre/${encode(genre)}`,
    LANGUAGES: "/banner-movies/languages",
    GENRES: "/banner-movies/genres",
  },
  MOVIES: {
    HOME: "/home/movies",
    VIEW_MORE: "/movies/view-more",
    CATEGORY: (category) => `/movies/${encode(category)}`,
    CATEGORY_FILTER: "/home/movies",
  },

  SEARCH: {
    BY_ID: (id) => `/search/${encode(id)}`,
    LIST: "/search",
    STARTS_WITH: (letter) => `/search/start=${encode(letter)}`,
    TRENDING: "/search/trending",
    LATEST: "/search/latest",
    FUZZY: "/search/fuzzy",
    HISTORY: (userId) => `/search/history/${encode(userId)}`,
  },

  WATCHLIST: {
    LIST: (userId) => `/watchlist/${encode(userId)}`,
  },

  PREFERENCES: {
    GET: (userId) => `/preferences/${encode(userId)}`,
  },

  RECENTLY_VIEWED: {
    LIST: (userId) => `/recently-viewed/${encode(userId)}`,
  },

  RECOMMENDATIONS: {
    LIST: (userId) => `/recommendations/${encode(userId)}`,
  },

  PROFILES: {
    LIST: "/profiles",
    CREATE: "/profiles",
    DELETE: (id) => `/profiles/${encode(id)}`,
  },
};
