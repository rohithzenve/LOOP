import { Link, Navigate, useLocation } from "react-router-dom";
import "./PasswordChanged.css";

function PasswordChanged() {
  const location = useLocation();

  if (!location.state?.passwordChanged) {
    return <Navigate to="/login" replace />;
  }

  return (
    <main className="password-changed-page">
      <section className="password-changed-card" aria-labelledby="password-changed-title">
        <Link className="password-changed-brand" to="/login" aria-label="Return to LOOP sign in">
          <span className="password-changed-brand-mark" aria-hidden="true">L</span>
          <span>LOOP</span>
        </Link>

        <div className="password-changed-content" role="status">
          <span className="password-changed-mark" aria-hidden="true">✓</span>
          <p className="password-changed-eyebrow">PASSWORD UPDATED</p>
          <h1 id="password-changed-title">Your password has changed.</h1>
          <p className="password-changed-description">
            You can now sign in to LOOP using your new password.
          </p>
          <Link className="password-changed-submit" to="/login">Return to sign in</Link>
        </div>
      </section>
    </main>
  );
}

export default PasswordChanged;
