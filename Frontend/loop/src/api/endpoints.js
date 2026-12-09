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
    GOOGLE: "/auth/google",
    FORGOT_PASSWORD: "/auth/forgot-password",
    VERIFY_OTP: "/auth/verify-otp",
    RESET_PASSWORD: "/auth/reset-password",
    LOGOUT: "/auth/logout",
    ME: "/auth/me",
  },
};