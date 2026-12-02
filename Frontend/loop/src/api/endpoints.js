export const ENDPOINTS = {
  MOVIES: {
    LIST: "/movies",
    DETAIL: (id) => `/movies/${id}`,
    SEARCH: "/movies/search",
    TRENDING: "/movies/trending",
  },
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
  },
};
