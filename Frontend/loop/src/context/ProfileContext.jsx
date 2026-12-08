import { createContext, useContext, useEffect, useState } from "react";
import { STORAGE_KEYS } from "../constants/storage";
import { ROLES, getRoleForProfile } from "../constants/roles";
import { NAV_ITEMS } from "../constants/navigation";

const ProfileContext = createContext(null);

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
  return readStorage(STORAGE_KEYS.PROFILES, []);
}

function getInitialActiveId() {
  return readStorage(STORAGE_KEYS.ACTIVE_PROFILE, null);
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

  let activeProfile = null;
  if (profiles.length > 0) {
    activeProfile = profiles[0];
  }

  for (let i = 0; i < profiles.length; i++) {
    if (profiles[i].id === activeId) {
      activeProfile = profiles[i];
      break;
    }
  }

  let role = ROLES.ADULT;
  if (activeProfile) {
    role = getRoleForProfile(activeProfile);
  }

  const navItems = NAV_ITEMS[role];

  function switchProfile(id) {
    setActiveId(id);
  }

  function addProfile(data) {
    const newProfile = {
      id: "p" + Date.now(),
      name: data.name,
      age: data.age,
      isKids: data.isKids,
    };

    setProfiles(profiles.concat([newProfile]));

    if (!activeProfile) {
      setActiveId(newProfile.id);
    }
  }

  function deleteProfile(id) {
    const remaining = [];

    for (let i = 0; i < profiles.length; i++) {
      if (profiles[i].id !== id) {
        remaining.push(profiles[i]);
      }
    }

    setProfiles(remaining);

    if (activeProfile && activeProfile.id === id) {
      if (remaining.length > 0) {
        setActiveId(remaining[0].id);
      } else {
        setActiveId(null);
      }
    }
  }

  const value = {
    profiles: profiles,
    setProfiles: setProfiles,
    activeProfile: activeProfile,
    role: role,
    navItems: navItems,
    switchProfile: switchProfile,
    addProfile: addProfile,
    deleteProfile: deleteProfile,
  };

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export function useProfile() {
  return useContext(ProfileContext);
}