import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, Mail } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import AuthShell from "../components/auth/AuthShell";
import AuthInput, { EyeToggle } from "../components/auth/AuthInput";
import { getGoogleLoginUrl, login } from "../api/services/authService";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
//   const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleEmailChange(event) {
    setEmail(event.target.value);
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value);
  }

  // function handleRememberChange(event) {
  //   setRememberMe(event.target.checked);
  // }

  function togglePassword() {
    setShowPassword(!showPassword);
  }

  function handleGoogle() {
    window.location.href = getGoogleLoginUrl();
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const cleanEmail = email.trim().toLowerCase();
    const found = {};

    if (!EMAIL_PATTERN.test(cleanEmail)) {
      found.email = "Enter a valid email address.";
    }

    if (password.length === 0) {
      found.password = "Enter your password.";
    }

    setErrors(found);
    setServerError("");

    if (Object.keys(found).length > 0) {
      return;
    }

    setSubmitting(true);

    try {
      await login(cleanEmail, password, rememberMe);
      navigate("/my-space");
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  let buttonText = "Login";
  if (submitting) {
    buttonText = "Logging in...";
  }

  const forgotLink = (
    <Link
      to="/forgot-password"
      className="text-xs font-medium text-accent transition hover:text-white"
    >
      Forgot password?
    </Link>
  );

  return (
    <AuthShell>
      <div className="mb-7 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-white/60">
          Login to continue watching
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <AuthInput
          id="login-email"
          label="Email"
          icon={Mail}
          type="email"
          value={email}
          onChange={handleEmailChange}
          error={errors.email}
          placeholder="you@example.com"
          autoComplete="email"
        />

        <AuthInput
          id="login-password"
          label="Password"
          icon={Lock}
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={handlePasswordChange}
          error={errors.password}
          placeholder="Enter your password"
          autoComplete="current-password"
          labelAction={forgotLink}
          rightSlot={
            <EyeToggle visible={showPassword} onClick={togglePassword} />
          }
        />

        {/* <label
          htmlFor="login-remember"
          className="mb-2 flex w-fit cursor-pointer items-center gap-2 text-sm text-white/70"
        >
          <input
            id="login-remember"
            type="checkbox"
            checked={rememberMe}
            onChange={handleRememberChange}
            className="h-4 w-4 cursor-pointer rounded accent-primary"
          />
          Remember me
        </label> */}

        <p className="mb-3 min-h-[1.25rem] text-center text-xs text-red-300">
          {serverError}
        </p>

        <motion.button
          type="submit"
          disabled={submitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-background transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {buttonText}
        </motion.button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-white/15" />
        <span className="text-xs uppercase tracking-widest text-white/50">
          or
        </span>
        <span className="h-px flex-1 bg-white/15" />
      </div>

      <motion.button
        type="button"
        onClick={handleGoogle}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/20 bg-white/10 py-3 text-sm font-medium text-white transition hover:bg-white/20"
      >
        <FcGoogle size={20} />
        Continue with Google
      </motion.button>

      <p className="mt-6 text-center text-sm text-white/60">
        New to LOOP?{" "}
        <Link
          to="/register"
          className="font-semibold text-accent transition hover:text-white"
        >
          Create account
        </Link>
      </p>
    </AuthShell>
  );
}
