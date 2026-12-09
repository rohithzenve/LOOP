import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, Mars, Plus, Trash2, Venus, X } from "lucide-react";

import { useProfile } from "../context/ProfileContext";

function ProfileAvatar({ gender = "male", selected = false, size = "large" }) {
  const Icon = gender === "female" ? Venus : Mars;

  const dimensions = size === "small" ? "h-9 w-9" : "h-28 w-28 sm:h-32 sm:w-32";

  const iconSize = size === "small" ? 18 : 48;

  return (
    <span
      className={`relative grid ${dimensions} place-items-center rounded-md border ${
        selected ? "border-white" : "border-white/10"
      } bg-[#252525] text-[#d8d8d8] transition-colors`}
    >
      <Icon size={iconSize} strokeWidth={1.35} />

      {selected && (
        <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-white text-black">
          <Check size={14} strokeWidth={3} />
        </span>
      )}
    </span>
  );
}

export default function ProfilePage() {
  const navigate = useNavigate();

  const { profiles, activeProfile, switchProfile, addProfile, deleteProfile } =
    useProfile();

  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("male");
  const [isKids, setIsKids] = useState(false);
  const [manageMode, setManageMode] = useState(false);
  const [formError, setFormError] = useState("");

  function submitProfile(event) {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) {
      setFormError("Enter a profile name.");
      return;
    }
    if (
      profiles.some(
        (profile) => profile.name.toLowerCase() === cleanName.toLowerCase(),
      )
    ) {
      setFormError("A profile with this name already exists.");
      return;
    }

    try {
      addProfile({
        name: cleanName,
        avatar,
        isKids,
      });

      setName("");
      setAvatar("male");
      setIsKids(false);
      setFormError("");
      setIsAdding(false);
    } catch (error) {
      setFormError(error.message || "Unable to create profile.");
    }
  }

  function selectProfile(profile) {
    if (manageMode) return;

    switchProfile(profile.id);

    navigate("/home", { replace: true });
  }

  function removeProfile(profile) {
    if (profiles.length <= 1) {
      setFormError("You must keep at least one profile.");
      return;
    }

    const confirmed = window.confirm(`Delete the profile "${profile.name}"?`);

    if (confirmed) {
      deleteProfile(profile.id);
      setFormError("");
    }
  }

  function closeForm() {
    setIsAdding(false);
    setName("");
    setAvatar("male");
    setIsKids(false);
    setFormError("");
  }

  return (
    <main className="min-h-screen bg-[#141414] px-5 pb-20 pt-8 text-white sm:px-10">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        <span className="text-2xl font-black tracking-[0.22em] text-[#e50914]">
          LOOP
        </span>

        <button
          onClick={() => {
            setManageMode((current) => !current);
            setFormError("");
          }}
          className="min-w-24 border border-white/35 px-3 py-2 text-xs font-semibold tracking-wide text-white/75 transition hover:border-white hover:text-white"
        >
          {manageMode ? "DONE" : "MANAGE"}
        </button>
      </header>

      <section className="mx-auto mt-24 max-w-5xl sm:mt-32">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-3xl font-medium tracking-tight sm:text-5xl">
            Who's watching?
          </h1>

          <p className="mt-4 text-sm text-white/45">
            {manageMode
              ? "Select a profile to remove it."
              : "Choose a profile to continue."}
          </p>
        </motion.div>

        <div className="mx-auto mt-14 flex max-w-5xl flex-wrap justify-center gap-x-5 gap-y-9 sm:mt-16 sm:gap-x-8">
          {profiles.map((profile, index) => {
            const selected = activeProfile?.id === profile.id;

            return (
              <motion.div
                key={profile.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: Math.min(index * 0.035, 0.3),
                }}
                className="group relative w-[112px] text-center sm:w-[140px]"
              >
                <button
                  type="button"
                  onClick={() => selectProfile(profile)}
                  className="w-full focus:outline-none"
                  aria-label={`Select ${profile.name} profile`}
                >
                  <span
                    className={`mx-auto block w-fit rounded-md transition duration-150 ${
                      !manageMode
                        ? "group-hover:scale-[1.04] group-hover:ring-2 group-hover:ring-white"
                        : ""
                    }`}
                  >
                    <ProfileAvatar
                      gender={profile.avatar}
                      selected={selected}
                    />
                  </span>

                  <span
                    className={`mt-4 block truncate text-sm transition ${
                      selected
                        ? "text-white"
                        : "text-[#808080] group-hover:text-white"
                    }`}
                  >
                    {profile.name}
                  </span>

                  {profile.isKids && (
                    <span className="mt-1 block text-[10px] font-semibold tracking-[0.14em] text-[#aaa]">
                      KIDS
                    </span>
                  )}
                </button>

                {manageMode && (
                  <button
                    type="button"
                    onClick={() => removeProfile(profile)}
                    aria-label={`Delete ${profile.name}`}
                    className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full border border-white/20 bg-black text-white transition hover:bg-[#e50914]"
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </motion.div>
            );
          })}

          {!manageMode && (
            <button
              type="button"
              onClick={() => {
                setFormError("");
                setIsAdding(true);
              }}
              className="group w-[112px] text-center sm:w-[140px]"
            >
              <span className="mx-auto grid h-28 w-28 place-items-center rounded-md border border-white/15 bg-[#252525] text-[#777] transition group-hover:border-white group-hover:bg-[#333] group-hover:text-white sm:h-32 sm:w-32">
                <Plus size={48} strokeWidth={1.2} />
              </span>

              <span className="mt-4 block text-sm text-[#808080] transition group-hover:text-white">
                Add Profile
              </span>
            </button>
          )}
        </div>

        {formError && (
          <p className="mt-8 text-center text-sm text-red-400">{formError}</p>
        )}

        <AnimatePresence>
          {isAdding && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                  closeForm();
                }
              }}
            >
              <motion.form
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                onSubmit={submitProfile}
                className="relative w-full max-w-md border border-white/15 bg-[#181818] p-7 shadow-2xl sm:p-9"
              >
                <button
                  type="button"
                  onClick={closeForm}
                  aria-label="Close"
                  className="absolute right-5 top-5 text-white/50 hover:text-white"
                >
                  <X size={20} />
                </button>

                <h2 className="text-2xl font-medium">Add Profile</h2>

                <p className="mt-2 text-sm text-white/45">
                  Create a new viewing profile.
                </p>

                <label
                  htmlFor="profile-name"
                  className="mt-7 block text-sm text-white/75"
                >
                  Profile name
                </label>

                <input
                  id="profile-name"
                  autoFocus
                  maxLength={24}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter a name"
                  className="mt-2 w-full border border-white/20 bg-[#252525] px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-white"
                />

                <p className="mt-6 text-sm text-white/75">Choose an avatar</p>

                <div className="mt-3 flex gap-4">
                  <button
                    type="button"
                    onClick={() => setAvatar("male")}
                    className={`flex items-center gap-2 border px-3 py-2 text-sm ${
                      avatar === "male"
                        ? "border-white bg-white/10"
                        : "border-white/15 text-white/60"
                    }`}
                  >
                    <Mars size={18} />
                    Male
                  </button>

                  <button
                    type="button"
                    onClick={() => setAvatar("female")}
                    className={`flex items-center gap-2 border px-3 py-2 text-sm ${
                      avatar === "female"
                        ? "border-white bg-white/10"
                        : "border-white/15 text-white/60"
                    }`}
                  >
                    <Venus size={18} />
                    Female
                  </button>
                </div>

                <label className="mt-6 flex cursor-pointer items-center gap-3 text-sm text-white/75">
                  <input
                    type="checkbox"
                    checked={isKids}
                    onChange={(event) => setIsKids(event.target.checked)}
                    className="h-4 w-4 accent-[#e50914]"
                  />
                  Kids profile
                </label>

                {formError && (
                  <p className="mt-4 text-sm text-red-400">{formError}</p>
                )}

                <div className="mt-8 flex gap-3">
                  <button
                    type="button"
                    onClick={closeForm}
                    className="flex-1 border border-white/25 px-4 py-3 text-sm text-white/75 transition hover:border-white hover:text-white"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="flex-1 bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-white/85"
                  >
                    Continue
                  </button>
                </div>
              </motion.form>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-16 text-center text-xs text-white/30">
          You can create as many profiles as you need.
        </p>
      </section>
    </main>
  );
}
