import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { STORAGE_KEYS } from "../constants/storage";
import { useProfile } from "./ProfileContext";

const WatchlistContext = createContext(null);

const readLists = () => {
  try {
    const value = localStorage.getItem(STORAGE_KEYS.WATCHLIST);
    return value ? JSON.parse(value) : {};
  } catch {
    return {};
  }
};

export function WatchlistProvider({ children }) {
  const { activeProfile } = useProfile();
  const [lists, setLists] = useState(readLists);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(lists));
  }, [lists]);

  const value = useMemo(() => {
    const profileId = activeProfile.id;
    const ids = lists[profileId] || [];

    const toggle = (movieId) => {
      setLists((prev) => {
        const current = prev[profileId] || [];
        const next = current.includes(movieId)
          ? current.filter((id) => id !== movieId)
          : [...current, movieId];
        return { ...prev, [profileId]: next };
      });
    };

    return { ids, has: (movieId) => ids.includes(movieId), toggle };
  }, [lists, activeProfile.id]);

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  );
}

export const useWatchlist = () => useContext(WatchlistContext);
