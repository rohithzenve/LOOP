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
    REQUEST_PASSWORD_RESET_CODE: "/auth/password-reset/request",
    VERIFY_PASSWORD_RESET_CODE: "/auth/password-reset/verify",
    COMPLETE_PASSWORD_RESET: "/auth/password-reset/complete",
  },
};
