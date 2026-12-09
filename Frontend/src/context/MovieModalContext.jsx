import { createContext, useContext, useEffect, useState } from "react";
import { useProfile } from "./ProfileContext";

const MovieModalContext = createContext(null);

export function MovieModalProvider({ children }) {
  const { activeProfile } = useProfile();
  const [selectedMovie, setSelectedMovie] = useState(null);

  let profileId = null;
  if (activeProfile) {
    profileId = activeProfile.id;
  }

  function openMovie(movie) {
    setSelectedMovie(movie);
  }

  function closeMovie() {
    setSelectedMovie(null);
  }

  useEffect(() => {
    setSelectedMovie(null);
  }, [profileId]);

  const value = {
    selectedMovie: selectedMovie,
    openMovie: openMovie,
    closeMovie: closeMovie,
  };

  return (
    <MovieModalContext.Provider value={value}>
      {children}
    </MovieModalContext.Provider>
  );
}

export function useMovieModal() {
  return useContext(MovieModalContext);
}