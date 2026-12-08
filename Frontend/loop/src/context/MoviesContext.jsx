import { createContext, useEffect, useState } from "react";
import { getMovies } from "../api/services/movieService";
import { useProfile } from "./ProfileContext";
import { filterForProfile } from "../utils/contentFilter";

export const MoviesContext = createContext(null);

const FALLBACK_PROFILE = { id: "none", name: "", age: 18, isKids: false };

export function MoviesProvider({ children }) {
  const { activeProfile } = useProfile();
  const [allMovies, setAllMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadMovies() {
      try {
        const data = await getMovies();
        if (!cancelled) {
          setAllMovies(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadMovies();

    return function () {
      cancelled = true;
    };
  }, []);

  let profileForFilter = FALLBACK_PROFILE;
  if (activeProfile) {
    profileForFilter = activeProfile;
  }

  const filteredMovies = filterForProfile(allMovies, profileForFilter);

  const value = {
    movies: filteredMovies,
    loading: loading,
    error: error,
  };

  return (
    <MoviesContext.Provider value={value}>{children}</MoviesContext.Provider>
  );
}