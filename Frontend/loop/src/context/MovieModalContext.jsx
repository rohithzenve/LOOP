import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useProfile } from "./ProfileContext";

const MovieModalContext = createContext(null);

export function MovieModalProvider({ children }) {
  const { activeProfile } = useProfile();
  const [selectedMovie, setSelectedMovie] = useState(null);

  const closeMovie = useCallback(() => setSelectedMovie(null), []);

  useEffect(() => {
    setSelectedMovie(null);
  }, [activeProfile.id]);

  const value = useMemo(
    () => ({ selectedMovie, openMovie: setSelectedMovie, closeMovie }),
    [selectedMovie, closeMovie],
  );

  return (
    <MovieModalContext.Provider value={value}>
      {children}
    </MovieModalContext.Provider>
  );
}

export const useMovieModal = () => useContext(MovieModalContext);
