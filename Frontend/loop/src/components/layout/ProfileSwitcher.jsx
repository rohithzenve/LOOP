import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useProfile } from "../../context/ProfileContext";

export default function ProfileSwitcher() {
  const { profiles, activeProfile, switchProfile } = useProfile();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event) => {
      if (!containerRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  const handleSelect = (id) => {
    switchProfile(id);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative ml-1">
      <motion.button
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Switch profile"
        className="grid h-10 w-10 place-items-center rounded-full bg-primary text-sm font-bold text-background"
      >
        {activeProfile.name[0]}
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
            <p className="px-3 pb-1 pt-2 text-xs uppercase tracking-widest text-muted">
              Who's watching?
            </p>
            {profiles.map((profile) => (
              <button
                key={profile.id}
                onClick={() => handleSelect(profile.id)}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-line"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-sm font-bold text-background">
                  {profile.name[0]}
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-medium text-foreground">
                    {profile.name}
                  </span>
                  <span className="block text-xs text-muted">
                    {profile.isKidz ? "Kidz" : `Age ${profile.age}`}
                  </span>
                </span>
                {profile.id === activeProfile.id && (
                  <Check size={16} className="text-primary" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
