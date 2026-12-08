import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProfile } from "../../context/ProfileContext";
import "bootstrap/dist/css/bootstrap.min.css";
import profileImage from "../../assets/images/OI.jpg";
import "./profile.css";

function ProfileAvatar({ profile }) {
  return (
    <span className={`profile-avatar${profile.isKids ? " profile-avatar-kids" : ""}`}>
      {profile.profileImage ? (
        <img className="profile-avatar-image" src={profile.profileImage} alt="" />
      ) : profile.isKids ? (
        "KIDS"
      ) : (
        <img className="profile-avatar-image" src={profileImage} alt="" />
      )}
    </span>
  );
}

export default function Profile() {
  const navigate = useNavigate();
  const { profiles, setProfiles, activeProfile, switchProfile } = useProfile();
  const [selectedId, setSelectedId] = useState(activeProfile?.id);
  const [adding, setAdding] = useState(false);
  const [created, setCreated] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isKids, setIsKids] = useState(false);
  const [profileImagePreview, setProfileImagePreview] = useState("");
  const [error, setError] = useState("");

  const chooseProfileImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose a valid image file.");
      event.target.value = "";
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setError("Profile image must be smaller than 3 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setProfileImagePreview(String(reader.result));
      setError("");
    };
    reader.readAsDataURL(file);
  };

  const chooseProfile = (id) => {
    setSelectedId(id);
    switchProfile(id);
    navigate("/home", { replace: true });
  };

  const openCreateProfile = () => {
    setProfileImagePreview("");
    setAdding(true);
    setError("");
  };

  const closeCreateProfile = () => {
    setProfileImagePreview("");
    setAdding(false);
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
      age: Number(age),
      gender,
      preferredLanguage,
      isKids,
      profileImage: profileImagePreview,
    };
    setProfiles((current) => [...current, profile]);
    setSelectedId(profile.id);
    switchProfile(profile.id);
    setAdding(false);
    setCreated(true);
  };

  return (
    <main className="profile-page">
      <section className="profile-picker" aria-labelledby="profile-title">
        
       
        <h1 id="profile-title">Who’s watching?</h1>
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
          <button className="profile-choice" type="button" onClick={openCreateProfile}>
            <span className="profile-avatar profile-avatar-add" aria-hidden="true">+</span>
            <span className="profile-name">Add</span>
          </button>
        </div>
      </section>

      {adding && (
        <div className="profile-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeCreateProfile(); }}>
          <section className="profile-dialog" role="dialog" aria-modal="true" aria-labelledby="add-profile-title">
            <button className="profile-dialog-close" type="button" onClick={closeCreateProfile} aria-label="Close">×</button>
            <p className="profile-eyebrow">NEW USER</p>
            <h2 id="add-profile-title">Create a profile</h2>
            <p className="profile-dialog-copy">Add a profile.</p>
            <form onSubmit={createProfile}>
              <div className="profile-picture-picker">
                <span className="profile-picture-preview-wrap">
                  <img
                    className="profile-picture-preview"
                    src={profileImagePreview || profileImage}
                    alt="Profile picture preview"
                  />
                </span>
                <label className="profile-picture-input">
                  <span>Profile picture <span className="profile-optional"></span></span>
                  <input type="file" accept="image/*" onChange={chooseProfileImage} aria-label="Choose profile picture" />
                </label>
              </div>
              <label htmlFor="profile-name">Profile name</label>
              <input className="profile-form-input" id="profile-name" autoFocus maxLength={24} value={name} onChange={(event) => { setName(event.target.value); setError(""); }} placeholder="Enter a name" required />
              <fieldset className="profile-age-fieldset">
                <legend>Age group</legend>
                <div className="profile-age-options">
                  <label className="profile-age-option form-check">
                    <input className="form-check-input" type="radio" name="profile-age" value="12" checked={age === "12"} onChange={(event) => setAge(event.target.value)} required />
                    <span className="form-check-label">Under 13</span>
                  </label>
                  <label className="profile-age-option form-check">
                    <input className="form-check-input" type="radio" name="profile-age" value="15" checked={age === "15"} onChange={(event) => setAge(event.target.value)} required />
                    <span className="form-check-label">13–17</span>
                  </label>
                  <label className="profile-age-option form-check">
                    <input className="form-check-input" type="radio" name="profile-age" value="18" checked={age === "18"} onChange={(event) => setAge(event.target.value)} required />
                    <span className="form-check-label">18+</span>
                  </label>
                </div>
              </fieldset>
              <div className="profile-demographics">
                <div>
                  <label htmlFor="profile-gender">Gender</label>
                  <select className="profile-form-input" id="profile-gender" value={gender} onChange={(event) => setGender(event.target.value)} required>
                    <option value="" disabled>Select gender</option>
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    
                    <option value="prefer-not-to-say">Other</option>
                  </select>
                </div>
              </div>
              <label htmlFor="profile-language">Preferred language</label>
              <select
                className="form-select profile-language-select"
                id="profile-language"
                value={preferredLanguage}
                onChange={(event) => setPreferredLanguage(event.target.value)}
                required
              >
                <option value="" disabled>Select preferred language</option>
                <option value="Tamil">Tamil</option>
                <option value="Telugu">Telugu</option>
                <option value="Malayalam">Malayalam</option>
                <option value="Kannada">Kannada</option>
                <option value="Hindi">Hindi</option>
                <option value="English">English</option>
                <option value="Bengali">Bengali</option>
                <option value="Marathi">Marathi</option>
              </select>
              <label htmlFor="profile-email">Email address</label>
              <input className="profile-form-input" id="profile-email" type="email" autoComplete="email" maxLength={254} value={email} onChange={(event) => { setEmail(event.target.value); setError(""); }} placeholder="you@example.com" required />
              <label htmlFor="profile-password">Password</label>
              <input className="profile-form-input" id="profile-password" type="password" autoComplete="new-password" minLength={8} value={password} onChange={(event) => { setPassword(event.target.value); setError(""); }} placeholder="At least 8 characters" required />
              <label htmlFor="profile-confirm-password">Confirm password</label>
              <input className="profile-form-input" id="profile-confirm-password" type="password" autoComplete="new-password" minLength={8} value={confirmPassword} onChange={(event) => { setConfirmPassword(event.target.value); setError(""); }} placeholder="Re-enter password" required />
              <label className="profile-kids-toggle">
                <input type="checkbox" checked={isKids} onChange={(event) => setIsKids(event.target.checked)} />
                <span><strong>Kidz profile</strong><small>Show age-appropriate movies and shows</small></span>
              </label>
              {error && <p className="profile-error" role="alert">{error}</p>}
              <button className="profile-create-button" type="submit">Create profile</button>


            </form>
          </section>
        </div>
      )}

      {created && (
        <div className="profile-dialog-backdrop">
          <section className="profile-dialog profile-success-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-success-title">
            <p className="profile-eyebrow">SUCCESS</p>
            <h2 id="profile-success-title">Profile created successfully</h2>
            <button
              className="profile-create-button"
              type="button"
              onClick={() => {
                setCreated(false);
                navigate("/profile", { replace: true });
              }}
            >
              OK
            </button>
          </section>
        </div>
      )}
    </main>
  );
}
