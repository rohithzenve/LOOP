import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
//import client from "../../api/client";
//import { ENDPOINTS } from "../../api/endpoints";
import "./login.css";

function App() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(() => Boolean(localStorage.getItem('loopRememberedEmail')))
  const [email, setEmail] = useState(() => localStorage.getItem('loopRememberedEmail') || '')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loginSuccessful, setLoginSuccessful] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  
const handleSubmit = (event) => {
  event.preventDefault();
  setMessage("");

  if (!email.trim() || !password.trim()) {
    setMessage("Please enter your email and password.");
    return;
  }

  const savedDemoPassword = localStorage.getItem(
    `loopDemoPassword:${email.trim().toLowerCase()}`,
  );
  if (savedDemoPassword && savedDemoPassword !== password) {
    setMessage("Incorrect email or password.");
    return;
  }

  setIsSubmitting(true);

  // Demo-only frontend login
  if (rememberMe) {
    localStorage.setItem("loopRememberedEmail", email.trim());
  } else {
    localStorage.removeItem("loopRememberedEmail");
  }

  sessionStorage.setItem("loopDemoLogin", "true");

  setLoginSuccessful(true);
  setIsSubmitting(false);
};


  return (
    <main className="login-page">
      

      <section className="form-panel">
        <div className="form-wrap">
          <header className="form-header">
            <p>WELCOME BACK</p>
            <h2>Sign in</h2>
            
          </header>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <div className="input-wrap">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3.5 6.5h17v11h-17zM4 7l8 6 8-6" />
              </svg>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setMessage('')
                }}
                required
              />
            </div>

            <div className="password-heading">
              <label htmlFor="password">Password</label>
              <button
                type="button"
                onClick={() => navigate('/forgot-password', { state: { email } })}
              >
                Forgot password?
              </button>
            </div>
            <div className="input-wrap">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="5" y="10" width="14" height="10" rx="2" />
                <path d="M8 10V7a4 4 0 018 0v3" />
              </svg>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  setMessage('')
                }}
                required
              />
              <button
                className="password-toggle"
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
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

            

            <button
              className="sign-in-button"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Signing in...' : 'Submit'}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
            {message && <p className="form-message" role="alert">{message}</p>}
          </form>

          <div className="divider"><span>OR</span></div>

          <button
            className="google-button"
            type="button"
            onClick={() => setMessage('Google sign-in is not configured yet.')}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 01-2 3v2.6h3.2c1.9-1.7 3-4.2 3-7.4z" />
              <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2.1 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0012 22z" />
              <path fill="#FBBC05" d="M6.4 13.9a6 6 0 010-3.8V7.5H3.1a10 10 0 000 9l3.3-2.6z" />
              <path fill="#EA4335" d="M12 6a5.4 5.4 0 013.8 1.5l2.9-2.8A9.7 9.7 0 003.1 7.5l3.3 2.6A6 6 0 0112 6z" />
            </svg>
            Continue with Google
          </button>
          
          <p className="signup-prompt">
            New User? <Link to="/signin">Create an account</Link>
          </p>
        </div>
      </section>
      {loginSuccessful && (
        <div className="login-success-backdrop">
          <section
            className="login-success-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-success-title"
          >
            <h2 id="login-success-title">Login successful</h2>
            <p>You are now signed in to LOOP.</p>
            <button type="button" onClick={() => navigate('/profile', { replace: true })}>
              OK
            </button>
          </section>
        </div>
      )}
    </main>
  )
}

export default App
