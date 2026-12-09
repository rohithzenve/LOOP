import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";
import BrowsePage from "../pages/BrowsePage";
import MoviesPage from "../pages/MoviesPage";
import SeriesPage from "../pages/SeriesPage";
import CategoriesPage from "../pages/CategoriesPage";
import CategoryListPage from "../pages/CategoryListPage";
import CategoryMoviesPage from "../pages/CategoryMoviesPage";
import SearchPage from "../pages/SearchPage";
import Watchlist from "../pages/Watchlist";
import ProfilePage from "../pages/ProfilePage";
import { GuestRoute, ProtectedRoute } from "./RouteGuards";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/my-space" element={<ProfilePage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/browse/:collection" element={<BrowsePage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/series" element={<SeriesPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:kind" element={<CategoryListPage />} />
          <Route
            path="/categories/:kind/:name"
            element={<CategoryMoviesPage />}
          />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/watchlist" element={<Watchlist />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
