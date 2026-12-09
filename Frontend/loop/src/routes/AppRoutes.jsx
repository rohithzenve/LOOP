import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout'
import HomePage from '../pages/HomePage'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import ForgotPasswordPage from '../pages/ForgotPasswordPage'
import BrowsePage from '../pages/BrowsePage'
import MoviesPage from '../pages/MoviesPage'
import SeriesPage from '../pages/SeriesPage'
import CategoriesPage from '../pages/CategoriesPage'
import CategoryListPage from '../pages/CategoryListPage'
import CategoryMoviesPage from '../pages/CategoryMoviesPage'
import PlaceholderPage from '../pages/PlaceholderPage'

const placeholderRoutes = [
  { path: 'search', title: 'Search' },
  { path: 'watchlist', title: 'Watchlist' },
  { path: 'cartoons', title: 'Cartoons' },
  { path: 'kids-shows', title: 'Kids Shows' },
]

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="login" element={<LoginPage />} />
      <Route path="register" element={<RegisterPage />} />
      <Route path="forgot-password" element={<ForgotPasswordPage />} />
      <Route
        path="my-space"
        element={<PlaceholderPage title="Select Profile" />}
      />

      <Route element={<AppLayout />}>
        <Route path="home" element={<HomePage />} />
        <Route path="browse/:collection" element={<BrowsePage />} />
        <Route path="movies" element={<MoviesPage />} />
        <Route path="series" element={<SeriesPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="categories/:kind" element={<CategoryListPage />} />
        <Route
          path="categories/:kind/:name"
          element={<CategoryMoviesPage />}
        />
        {placeholderRoutes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={<PlaceholderPage title={route.title} />}
          />
        ))}
      </Route>
    </Routes>
  )
}