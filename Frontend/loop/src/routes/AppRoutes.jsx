import { Route, Routes } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import HomePage from "../pages/HomePage";
import BrowsePage from "../pages/BrowsePage";
import PlaceholderPage from "../pages/PlaceholderPage";

const placeholderRoutes = [
  { path: "search", title: "Search" },
  { path: "movies", title: "Movies" },
  { path: "series", title: "Web Series" },
  { path: "shows", title: "TV Shows" },
  { path: "categories", title: "Categories" },
  { path: "watchlist", title: "Watchlist" },
  { path: "cartoons", title: "Cartoons" },
  { path: "kids-shows", title: "Kids Shows" },
];

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="browse/:collection" element={<BrowsePage />} />
        {placeholderRoutes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={<PlaceholderPage title={route.title} />}
          />
        ))}
      </Route>
    </Routes>
  );
}
