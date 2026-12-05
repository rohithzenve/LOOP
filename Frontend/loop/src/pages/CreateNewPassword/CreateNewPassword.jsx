import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import client from "../../api/client";
import { ENDPOINTS } from "../../api/endpoints";
import "./CreateNewPassword.css";

function CreateNewPassword() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email ?? "";
  const resetToken = location.state?.resetToken ?? "";
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    setError("");
    try {
      await client.post(ENDPOINTS.AUTH.COMPLETE_PASSWORD_RESET, {
        email,
        resetToken,
        newPassword,
      });
      navigate("/password-changed", { state: { passwordChanged: true } });
    } catch (requestError) {
      const responseMessage =
        requestError.response?.data?.message ?? requestError.response?.data?.detail;
      setError(
        responseMessage ||
          (requestError.response
            ? "Your password could not be updated. Please try again."
            : "Cannot reach the password reset service. Please try again later."),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!email || !resetToken) {
    return <Navigate to="/forgot-password" replace />;
  }

  return (
    <main className="create-password-page">
      <section className="create-password-card" aria-labelledby="create-password-title">
        <Link className="create-password-brand" to="/login" aria-label="Return to LOOP sign in">
          <span className="create-password-brand-mark" aria-hidden="true">L</span>
          <span>LOOP</span>
        </Link>

        <header className="create-password-heading">
          <p className="create-password-eyebrow">SECURE YOUR ACCOUNT</p>
          <h1 id="create-password-title">Create a new password</h1>
          <p className="create-password-description">
            Choose a new password for <strong>{email}</strong>.
          </p>
        </header>

        <form className="create-password-form" onSubmit={handleSubmit}>
          <div className="create-password-field">
            <label htmlFor="new-password">New password</label>
            <div className="create-password-input-wrap">
              <input
                id="new-password"
                name="newPassword"
                type={showNewPassword ? "text" : "password"}
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                placeholder="At least 8 characters"
                value={newPassword}
                onChange={(event) => {
                  setNewPassword(event.target.value);
                  setError("");
                }}
                required
              />
              <button
                className="create-password-toggle"
                type="button"
                onClick={() => setShowNewPassword((visible) => !visible)}
                aria-label={showNewPassword ? "Hide new password" : "Show new password"}
              >
                {showNewPassword ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 3l18 18M10.7 10.7a2 2 0 002.6 2.6M9.8 5.3A10.8 10.8 0 0112 5c5.5 0 9 7 9 7a13 13 0 01-2.2 3.1M6.2 6.2C4.1 7.7 3 12 3 12s3.5 7 9 7c1.2 0 2.3-.3 3.3-.8" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div className="create-password-field">
            <label htmlFor="confirm-new-password">Confirm new password</label>
            <div className="create-password-input-wrap">
              <input
                id="confirm-new-password"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                placeholder="Re-enter your new password"
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  setError("");
                }}
                required
              />
              <button
                className="create-password-toggle"
                type="button"
                onClick={() => setShowConfirmPassword((visible) => !visible)}
                aria-label={
                  showConfirmPassword ? "Hide confirm password" : "Show confirm password"
                }
              >
                {showConfirmPassword ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 3l18 18M10.7 10.7a2 2 0 002.6 2.6M9.8 5.3A10.8 10.8 0 0112 5c5.5 0 9 7 9 7a13 13 0 01-2.2 3.1M6.2 6.2C4.1 7.7 3 12 3 12s3.5 7 9 7c1.2 0 2.3-.3 3.3-.8" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {error && <p className="create-password-error" role="alert">{error}</p>}

          <button
            className="create-password-submit"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Updating password..." : "Update password"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default CreateNewPassword;
