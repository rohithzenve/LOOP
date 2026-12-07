import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { STORAGE_KEYS } from "../constants/storage";
import { getRoleForProfile } from "../constants/roles";
import { NAV_ITEMS } from "../constants/navigation";

const ProfileContext = createContext(null);

const defaultProfiles = [
  { id: "p1", name: "Teena", age: 25, isKids: false },
  { id: "p2", name: "Teen", age: 15, isKids: false },
  { id: "p3", name: "Kids", age: 8, isKids: true },
];

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export function ProfileProvider({ children }) {
  const [profiles, setProfiles] = useState(() =>
    readStorage(STORAGE_KEYS.PROFILES, defaultProfiles).map((profile) =>
      profile.name === "Chandrasoodan" ? { ...profile, name: "Teena" } : profile,
    ),
  );
  const [activeId, setActiveId] = useState(() =>
    readStorage(STORAGE_KEYS.ACTIVE_PROFILE, "p1"),
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_PROFILE, JSON.stringify(activeId));
  }, [activeId]);

  const value = useMemo(() => {
    const activeProfile =
      profiles.find((profile) => profile.id === activeId) || profiles[0];
    const role = getRoleForProfile(activeProfile);
    return {
      profiles,
      setProfiles,
      activeProfile,
      role,
      navItems: NAV_ITEMS[role],
      switchProfile: setActiveId,
    };
  }, [profiles, activeId]);

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export const useProfile = () => useContext(ProfileContext);
