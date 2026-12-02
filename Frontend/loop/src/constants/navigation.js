import {
  Home,
  Search,
  Film,
  Tv,
  MonitorPlay,
  LayoutGrid,
  Bookmark,
  Baby,
  Popcorn,
} from "lucide-react";
import { ROLES } from "./roles";

const home = { key: "home", label: "Home", path: "/", icon: Home };
const search = {
  key: "search",
  label: "Search",
  path: "/search",
  icon: Search,
};
const movies = { key: "movies", label: "Movies", path: "/movies", icon: Film };
const series = {
  key: "series",
  label: "Web Series",
  path: "/series",
  icon: MonitorPlay,
};
const shows = { key: "shows", label: "TV Shows", path: "/shows", icon: Tv };
const categories = {
  key: "categories",
  label: "Categories",
  path: "/categories",
  icon: LayoutGrid,
};
const watchlist = {
  key: "watchlist",
  label: "Watchlist",
  path: "/watchlist",
  icon: Bookmark,
};
const cartoons = {
  key: "cartoons",
  label: "Cartoons",
  path: "/cartoons",
  icon: Baby,
};
const kidsShows = {
  key: "kids-shows",
  label: "Kids Shows",
  path: "/kids-shows",
  icon: Popcorn,
};

export const NAV_ITEMS = {
  [ROLES.ADULT]: [home, search, movies, series, shows, categories, watchlist],
  [ROLES.TEEN]: [home, search, movies, series, shows, categories, watchlist],
  [ROLES.KIDS]: [home, search, cartoons, kidsShows, watchlist],
};
