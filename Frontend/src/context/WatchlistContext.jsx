import { createContext, useContext, useEffect, useState } from "react";
import { STORAGE_KEYS } from "../constants/storage";
import { useProfile } from "./ProfileContext";

const WatchlistContext = createContext(null);

function readLists() {
  try {
    const value = localStorage.getItem(STORAGE_KEYS.WATCHLIST);
    if (value) {
      return JSON.parse(value);
    }
    return {};
  } catch {
    return {};
  }
}

export function WatchlistProvider({ children }) {
  const { activeProfile } = useProfile();
  const [lists, setLists] = useState(readLists);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(lists));
  }, [lists]);

  let profileId = null;
  if (activeProfile) {
    profileId = activeProfile.id;
  }

  let ids = [];
  if (profileId && lists[profileId]) {
    ids = lists[profileId];
  }

  function has(movieId) {
    return ids.includes(movieId);
  }

  function toggle(movieId) {
    if (!profileId) {
      return;
    }

    const updatedIds = [];

    if (ids.includes(movieId)) {
      for (let i = 0; i < ids.length; i++) {
        if (ids[i] !== movieId) {
          updatedIds.push(ids[i]);
        }
      }
    } else {
      for (let i = 0; i < ids.length; i++) {
        updatedIds.push(ids[i]);
      }
      updatedIds.push(movieId);
    }

    const updatedLists = { ...lists };
    updatedLists[profileId] = updatedIds;
    setLists(updatedLists);
  }

  const value = {
    ids: ids,
    has: has,
    toggle: toggle,
  };

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  return useContext(WatchlistContext);
}