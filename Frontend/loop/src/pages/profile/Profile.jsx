import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProfile } from "../../context/ProfileContext";
import "./profile.css";

function ProfileAvatar({ profile }) {
  return (
    <span className={`profile-avatar${profile.isKids ? " profile-avatar-kids" : ""}`}>
      {profile.isKids ? "KIDS" : <span className="profile-smile" aria-hidden="true">☺</span>}
    </span>
  );
}

export default function Profile() {
  const navigate = useNavigate();
  const { profiles, setProfiles, activeProfile, switchProfile } = useProfile();
  const [selectedId, setSelectedId] = useState(activeProfile?.id);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isKids, setIsKids] = useState(false);
  const [error, setError] = useState("");

  const chooseProfile = (id) => {
    setSelectedId(id);
    switchProfile(id);
    navigate("/home", { replace: true });
  };

  const createProfile = (event) => {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) {
      setError("Enter a name for this profile.");
      return;
    }
    const cleanEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(cleanEmail)) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    const profile = {
      id: `profile-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      age: isKids ? 8 : 25,
      isKids,
    };
    setProfiles((current) => [...current, profile]);
    switchProfile(profile.id);
    navigate("/home", { replace: true });
  };

  return (
    <main className="profile-page">
      <section className="profile-picker" aria-labelledby="profile-title">
        <p className="profile-eyebrow">LOOP</p>
        <h1 id="profile-title">Who's watching?</h1>
        <p className="profile-subtitle">Choose a profile to continue</p>

        <div className="profile-list">
          {profiles.map((profile) => (
            <button
              className={`profile-choice${selectedId === profile.id ? " is-selected" : ""}`}
              key={profile.id}
              type="button"
              onClick={() => chooseProfile(profile.id)}
              aria-label={`Continue as ${profile.name}${profile.isKids ? ", kids profile" : ""}`}
            >
              <span className="profile-avatar-wrap">
                <ProfileAvatar profile={profile} />
                {selectedId === profile.id && <span className="profile-check" aria-hidden="true">✓</span>}
              </span>
              <span className="profile-name">{profile.name}</span>
              {profile.isKids && <span className="profile-kind">Kids</span>}
            </button>
          ))}
          <button className="profile-choice" type="button" onClick={() => { setAdding(true); setError(""); }}>
            <span className="profile-avatar profile-avatar-add" aria-hidden="true">+</span>
            <span className="profile-name">Add</span>
          </button>
        </div>
      </section>

      {adding && (
        <div className="profile-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setAdding(false); }}>
          <section className="profile-dialog" role="dialog" aria-modal="true" aria-labelledby="add-profile-title">
            <button className="profile-dialog-close" type="button" onClick={() => setAdding(false)} aria-label="Close">×</button>
            <p className="profile-eyebrow">NEW USER</p>
            <h2 id="add-profile-title">Create a profile</h2>
            <p className="profile-dialog-copy">Add a profile for someone in your household.</p>
            <form onSubmit={createProfile}>
              <label htmlFor="profile-name">Profile name</label>
              <input className="profile-form-input" id="profile-name" autoFocus maxLength={24} value={name} onChange={(event) => { setName(event.target.value); setError(""); }} placeholder="Enter a name" required />
              <label htmlFor="profile-email">Email address</label>
              <input className="profile-form-input" id="profile-email" type="email" autoComplete="email" maxLength={254} value={email} onChange={(event) => { setEmail(event.target.value); setError(""); }} placeholder="you@example.com" required />
              <label htmlFor="profile-password">Password</label>
              <input className="profile-form-input" id="profile-password" type="password" autoComplete="new-password" minLength={8} value={password} onChange={(event) => { setPassword(event.target.value); setError(""); }} placeholder="At least 8 characters" required />
              <label htmlFor="profile-confirm-password">Confirm password</label>
              <input className="profile-form-input" id="profile-confirm-password" type="password" autoComplete="new-password" minLength={8} value={confirmPassword} onChange={(event) => { setConfirmPassword(event.target.value); setError(""); }} placeholder="Re-enter password" required />
              <label className="profile-kids-toggle">
                <input type="checkbox" checked={isKids} onChange={(event) => setIsKids(event.target.checked)} />
                <span><strong>Kids profile</strong><small>Show age-appropriate movies and shows</small></span>
              </label>
              {error && <p className="profile-error" role="alert">{error}</p>}
              <button className="profile-create-button" type="submit">Create profile</button>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
