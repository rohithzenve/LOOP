import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { STORAGE_KEYS } from "../constants/storage";
import { ROLES, getRoleForProfile } from "../constants/roles";
import { NAV_ITEMS } from "../constants/navigation";

const ProfileContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function getInitialProfiles() {
  const stored = readStorage(STORAGE_KEYS.PROFILES, []);

  if (!Array.isArray(stored)) {
    return [];
  }
  return stored.map((profile, index) => ({
    id: profile.id || `profile-${Date.now()}-${index}`,
    name: profile.name || "Profile",
    avatar: profile.avatar === "female" ? "female" : "male",
    isKids: Boolean(profile.isKids),
  }));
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

  const activeProfile =
    profiles.find((profile) => profile.id === activeId) || profiles[0] || null;

  const role = activeProfile ? getRoleForProfile(activeProfile) : ROLES.ADULT;

  const navItems = NAV_ITEMS[role] || NAV_ITEMS[ROLES.ADULT];

  function switchProfile(id) {
    const exists = profiles.some((profile) => profile.id === id);

    if (!exists) return;

    setActiveId(id);
  }

  function addProfile(data) {
    const cleanName = data.name.trim();
    if (!cleanName) {
      throw new Error("Profile name is required.");
    }
    const duplicate = profiles.some(
      (profile) => profile.name.toLowerCase() === cleanName.toLowerCase(),
    );
    if (duplicate) {
      throw new Error("A profile with this name already exists.");
    }

    const newProfile = {
      id: `profile-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: cleanName,
      avatar: data.avatar === "female" ? "female" : "male",
      isKids: Boolean(data.isKids),
    };

    setProfiles((current) => [...current, newProfile]);
    setActiveId((current) => current || newProfile.id);
    return newProfile;
  }

  function deleteProfile(id) {
    const remaining = profiles.filter((profile) => profile.id !== id);
    setProfiles(remaining);
    if (activeId === id) {
      setActiveId(remaining[0]?.id || null);
    }
  }

  const value = useMemo(
    () => ({
      profiles,
      activeProfile,
      role,
      navItems,
      switchProfile,
      addProfile,
      deleteProfile,
    }),
    [profiles, activeProfile, role, navItems],
  );
  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);

  if (!context) {
    throw new Error("useProfile must be used inside ProfileProvider");
  }

  return context;
}
