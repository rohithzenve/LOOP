import { useState } from "react";
import { Link } from "react-router-dom";
import client from "../../api/client";
import { ENDPOINTS } from "../../api/endpoints";
import "./signup.css";

const initialForm = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function SigninPage() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      await client.post(ENDPOINTS.AUTH.REGISTER, {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      setIsRegistered(true);
    } catch (requestError) {
      const responseMessage =
        requestError.response?.data?.message ?? requestError.response?.data?.detail;
      setError(
        responseMessage ||
          (requestError.response
            ? "Registration failed. Please review your details and try again."
            : "Cannot reach the registration service. Check that the backend is running."),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="signin-page">
      <section className="signin-card" aria-labelledby="signin-title">
        <Link className="signin-brand" to="/login" aria-label="Return to LOOP">
          <span className="signin-brand-mark" aria-hidden="true">L</span>
          <span>LOOP</span>
        </Link>

        {isRegistered ? (
          <div className="signin-success" role="status">
            <span className="signin-success-mark" aria-hidden="true">✓</span>
            <p className="signin-eyebrow">ACCOUNT CREATED</p>
            <h1 id="signin-title">Welcome to LOOP, {form.fullName.trim()}.</h1>
            <p className="signin-description">
              Your account was created successfully. You can now return to sign in.
            </p>
            <Link className="signin-submit" to="/login">Return to sign in</Link>
          </div>
        ) : (
          <>
            <header className="signin-heading">
              <p className="signin-eyebrow">JOIN LOOP</p>
              <h1 id="signin-title">Create your account</h1>
              <p className="signin-description">Enter your details to get started.</p>
            </header>

            <form className="signin-form" onSubmit={handleSubmit}>
              <div className="signin-field">
                <label htmlFor="fullName">Full name</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  maxLength={120}
                  placeholder="Your full name"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="signin-field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="signin-field">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  maxLength={128}
                  placeholder="At least 8 characters"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="signin-field">
                <label htmlFor="confirmPassword">Confirm password</label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  maxLength={128}
                  placeholder="Re-enter your password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              {error && <p className="signin-error" role="alert">{error}</p>}

              <button className="signin-submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Creating account..." : "Create account"}
              </button>
            </form>

            <p className="signin-footer">
              Already have an account? <Link to="/login">Return to sign in</Link>
            </p>
          </>
        )}
      </section>
    </main>
  );
}

export default SigninPage;
