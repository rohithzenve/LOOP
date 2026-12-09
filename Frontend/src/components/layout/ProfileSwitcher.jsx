import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  LayoutDashboard,
  LogOut,
  Mars,
  User,
  Venus,
} from "lucide-react";
import { useProfile } from "../../context/ProfileContext";
import { useAuth } from "../../context/AuthContext";

export default function ProfileSwitcher() {
  const { profiles, activeProfile, switchProfile } = useProfile();
  const { signOut, isLoggingOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  useEffect(() => {
    if (!open) return undefined;

    function handleOutsideClick(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [open]);

  async function handleSignOut() {
    setOpen(false);

    await signOut();

    navigate("/login", { replace: true });
  }

  const ActiveIcon = activeProfile?.avatar === "female" ? Venus : Mars;

  return (
    <div ref={containerRef} className="relative ml-1">
      <motion.button
        type="button"
        onClick={() => setOpen((current) => !current)}
        whileTap={{ scale: 0.96 }}
        aria-label="Open profile menu"
        className="grid h-10 w-10 place-items-center rounded-md border border-white/15 bg-[#252525] text-white transition hover:border-white"
      >
        {activeProfile ? <ActiveIcon size={20} /> : <User size={20} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.14 }}
            className="absolute bottom-full right-0 z-50 mb-3 w-64 border border-white/15 bg-[#181818] p-2 shadow-2xl"
          >
            <div className="mb-2 max-h-64 overflow-y-auto border-b border-white/10 pb-2">
              {profiles.map((profile) => {
                const Icon = profile.avatar === "female" ? Venus : Mars;

                const current = activeProfile?.id === profile.id;

                return (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() => {
                      switchProfile(profile.id);
                      setOpen(false);
                    }}
                    className="flex w-full items-center gap-3 px-3 py-2 text-left transition hover:bg-white/10"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded bg-[#303030] text-white/80">
                      <Icon size={18} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-white">
                        {profile.name}
                      </span>

                      <span className="block text-xs text-white/40">
                        {profile.isKids ? "Kids profile" : "Profile"}
                      </span>
                    </span>

                    {current && <Check size={15} className="text-white" />}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                navigate("/my-space");
              }}
              className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm text-white/80 transition hover:bg-white/10"
            >
              <LayoutDashboard size={17} />
              Manage profiles
            </button>

            <button
              type="button"
              disabled={isLoggingOut}
              onClick={handleSignOut}
              className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm text-red-300 transition hover:bg-white/10 disabled:opacity-50"
            >
              <LogOut size={17} />
              {isLoggingOut ? "Signing out..." : "Sign out"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
