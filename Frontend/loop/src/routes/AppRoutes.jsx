import { Route, Routes } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout'
import HomePage from '../pages/HomePage'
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
      <Route path="login" element={<PlaceholderPage title="Login" />} />
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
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