import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Check, LayoutDashboard, LogOut, User } from "lucide-react";
import { useProfile } from "../../context/ProfileContext";
import { STORAGE_KEYS } from "../../constants/storage";

export default function ProfileSwitcher() {
  const { profiles, activeProfile, switchProfile } = useProfile();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleOutsideClick(event) {
      const box = containerRef.current;
      if (box && !box.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return function () {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [open]);

  function toggleDropdown() {
    setOpen(!open);
  }

  function handleSelect(id) {
    switchProfile(id);
    setOpen(false);
  }

  function handleMySpace() {
    setOpen(false);
    navigate("/my-space");
  }

  function handleSignOut() {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    setOpen(false);
    navigate("/login");
  }

  function renderProfileItem(profile) {
    const isCurrent = activeProfile && profile.id === activeProfile.id;

    let ageLabel = "Age " + profile.age;
    if (profile.isKids) {
      ageLabel = "Kids";
    }

    function onProfileClick() {
      handleSelect(profile.id);
    }

    return (
      <button
        key={profile.id}
        onClick={onProfileClick}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-line"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-sm font-bold text-background">
          {profile.name[0]}
        </span>
        <span className="flex-1">
          <span className="block text-sm font-medium text-foreground">
            {profile.name}
          </span>
          <span className="block text-xs text-muted">{ageLabel}</span>
        </span>
        {isCurrent && <Check size={16} className="text-primary" />}
      </button>
    );
  }

  let triggerContent = <User size={20} />;
  if (activeProfile) {
    triggerContent = activeProfile.name[0];
  }

  let profileList = null;
  if (profiles.length > 0) {
    profileList = (
      <div className="mb-2 border-b border-line pb-2">
        {profiles.map(renderProfileItem)}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative ml-1">
      <motion.button
        onClick={toggleDropdown}
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Open profile menu"
        className="grid h-10 w-10 place-items-center rounded-full bg-primary text-sm font-bold text-background"
      >
        {triggerContent}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full right-0 mb-4 w-56 rounded-2xl border border-line bg-card p-2 shadow-2xl shadow-black/50"
          >
            {profileList}

            <button
              onClick={handleMySpace}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium text-foreground hover:bg-line"
            >
              <LayoutDashboard size={18} />
              My Space
            </button>

            <button
              onClick={handleSignOut}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium text-red-400 hover:bg-line"
            >
              <LogOut size={18} />
              Sign out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}