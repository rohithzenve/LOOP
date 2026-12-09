import { createContext, useEffect, useState } from "react";
import {
  getBannerMovies,
  getHomeMovies,
  getMoviesByCategory,
} from "../api/services/movieService";
import { useProfile } from "./ProfileContext";
import { filterForProfile } from "../utils/contentFilter";

export const MoviesContext = createContext(null);

const CATEGORY_CONFIG = [
  { key: "action", title: "Action Movies" },
  { key: "comedy", title: "Comedy Movies" },
  { key: "horror", title: "Horror Movies" },
  { key: "kids", title: "Kids Movies" },
  { key: "romance", title: "Romance Movies" },
];

const FALLBACK_PROFILE = {
  id: "none",
  name: "",
  age: 18,
  isKids: false,
};

function onlyMovies(items = []) {
  return items.filter((movie) => movie.type === "movie");
}

export function MoviesProvider({ children }) {
  const { activeProfile } = useProfile();

  const [bannerMovies, setBannerMovies] = useState([]);
  const [allMovies, setAllMovies] = useState([]);
  const [categories, setCategories] = useState({});
  const [categoryErrors, setCategoryErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bannerError, setBannerError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadHomeData() {
      setLoading(true);
      setError(null);
      setBannerError(null);
      setCategoryErrors({});

      const requests = await Promise.allSettled([
        getBannerMovies(),
        getHomeMovies(),
        ...CATEGORY_CONFIG.map((category) => getMoviesByCategory(category.key)),
      ]);

      if (cancelled) return;

      const [bannerResult, homeResult, ...categoryResults] = requests;

      if (bannerResult.status === "fulfilled") {
        setBannerMovies(onlyMovies(bannerResult.value));
      } else {
        setBannerMovies([]);
        setBannerError(bannerResult.reason);
      }

      if (homeResult.status === "fulfilled") {
        setAllMovies(onlyMovies(homeResult.value));
      } else {
        setAllMovies([]);
        setError(homeResult.reason);
      }

      const nextCategories = {};
      const nextCategoryErrors = {};

      CATEGORY_CONFIG.forEach((category, index) => {
        const result = categoryResults[index];

        if (result.status === "fulfilled") {
          nextCategories[category.key] = onlyMovies(result.value);
        } else {
          nextCategories[category.key] = [];
          nextCategoryErrors[category.key] = result.reason;
        }
      });

      setCategories(nextCategories);
      setCategoryErrors(nextCategoryErrors);
      setLoading(false);
    }

    loadHomeData();

    return () => {
      cancelled = true;
    };
  }, []);

  const profile = activeProfile || FALLBACK_PROFILE;

  const value = {
    bannerMovies: filterForProfile(bannerMovies, profile),
    movies: filterForProfile(allMovies, profile),

    categories: Object.fromEntries(
      Object.entries(categories).map(([key, items]) => [
        key,
        filterForProfile(items, profile),
      ]),
    ),

    categoryErrors,
    loading,
    error,
    bannerError,
  };

  return (
    <MoviesContext.Provider value={value}>{children}</MoviesContext.Provider>
  );
}
