import { createContext, useContext, useEffect, useState } from "react";
import { STORAGE_KEYS } from "../constants/storage";
import { getRoleForProfile } from "../constants/roles";
import { NAV_ITEMS } from "../constants/navigation";

const ProfileContext = createContext(null);

const defaultProfiles = [
  { id: "p1", name: "Chandrasoodan", age: 25, isKids: false },
  { id: "p2", name: "Teen", age: 15, isKids: false },
  { id: "p3", name: "Kids", age: 8, isKids: true },
];

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    if (value) {
      return JSON.parse(value);
    }
    return fallback;
  } catch {
    return fallback;
  }
}

function getInitialProfiles() {
  return readStorage(STORAGE_KEYS.PROFILES, defaultProfiles);
}

function getInitialActiveId() {
  return readStorage(STORAGE_KEYS.ACTIVE_PROFILE, "p1");
}

export function ProfileProvider({ children }) {
  const [profiles, setProfiles] = useState(getInitialProfiles);
  const [activeId, setActiveId] = useState(getInitialActiveId);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_PROFILE, JSON.stringify(activeId));
  }, [activeId]);

  let activeProfile = profiles[0];
  for (let i = 0; i < profiles.length; i++) {
    if (profiles[i].id === activeId) {
      activeProfile = profiles[i];
      break;
    }
  }

  const role = getRoleForProfile(activeProfile);
  const navItems = NAV_ITEMS[role];

  function switchProfile(id) {
    setActiveId(id);
  }

  const value = {
    profiles: profiles,
    setProfiles: setProfiles,
    activeProfile: activeProfile,
    role: role,
    navItems: navItems,
    switchProfile: switchProfile,
  };

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export function useProfile() {
  return useContext(ProfileContext);
}
