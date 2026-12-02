import { createContext, useEffect, useMemo, useState } from "react";
import { getMovies } from "../api/services/movieService";
import { useProfile } from "./ProfileContext";
import { filterForProfile } from "../utils/contentFilter";

export const MoviesContext = createContext(null);

export function MoviesProvider({ children }) {
  const { activeProfile } = useProfile();
  const [allMovies, setAllMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    getMovies()
      .then((data) => {
        if (!cancelled) setAllMovies(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(
    () => ({
      movies: filterForProfile(allMovies, activeProfile),
      loading,
      error,
    }),
    [allMovies, activeProfile, loading, error],
  );

  return (
    <MoviesContext.Provider value={value}>{children}</MoviesContext.Provider>
  );
}
