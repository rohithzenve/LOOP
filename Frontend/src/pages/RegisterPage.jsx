import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Lock, Mail, User } from "lucide-react";

import AuthShell from "../components/auth/AuthShell";
import AuthInput, { EyeToggle } from "../components/auth/AuthInput";
import { register } from "../api/services/authService";
import { countPassed, getPasswordChecks } from "../utils/passwordRules";

const NAME_PATTERN = /^[A-Za-z][A-Za-z .'-]{1,49}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const RULE_LABELS = [
  "8+ characters",
  "Uppercase",
  "Lowercase",
  "Number",
  "Symbol",
];

export default function RegisterPage() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const checks = getPasswordChecks(password);
  const score = countPassed(checks);

  function validate(cleanName, cleanEmail) {
    const found = {};

    if (!NAME_PATTERN.test(cleanName)) {
      found.fullName = "Enter your full name.";
    }

    if (!EMAIL_PATTERN.test(cleanEmail)) {
      found.email = "Enter a valid email address.";
    }

    if (score < checks.length) {
      found.password = "Password is too weak.";
    }

    if (!confirmPassword) {
      found.confirmPassword = "Confirm your password.";
    } else if (confirmPassword !== password) {
      found.confirmPassword = "Passwords do not match.";
    }

    return found;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();

    const found = validate(cleanName, cleanEmail);

    setErrors(found);
    setServerError("");
    setSuccessMessage("");

    if (Object.keys(found).length > 0) {
      return;
    }

    setSubmitting(true);

    try {
      await register({
        fullName: cleanName,
        email: cleanEmail,
        password,
        confirmPassword,
      });

      setSuccessMessage(
        "Account created successfully. Redirecting to login...",
      );

      // Registration does not automatically authenticate the user.
      navigate("/login", {
        replace: true,
        state: {
          registered: true,
          email: cleanEmail,
        },
      });
    } catch (err) {
      setServerError(
        err.userMessage ||
          err.response?.data?.message ||
          err.message ||
          "Unable to create your account.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  function renderRule(item, index) {
    const rowClass = item.passed ? "text-green-300" : "text-white/50";

    const marker = item.passed ? (
      <Check size={12} />
    ) : (
      <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
    );

    return (
      <li
        key={RULE_LABELS[index]}
        className={`flex items-center gap-1.5 text-xs transition-colors ${rowClass}`}
      >
        <span className="grid h-3 w-3 place-items-center">{marker}</span>
        {RULE_LABELS[index]}
      </li>
    );
  }

  return (
    <AuthShell wide>
      <div className="mb-5 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Create account
        </h1>

        <p className="mt-2 text-sm text-white/60">
          Join LOOP and start watching
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <AuthInput
              id="register-name"
              label="Full name"
              icon={User}
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              error={errors.fullName}
              placeholder="Your full name"
              autoComplete="name"
              maxLength={50}
            />
          </div>

          <div className="sm:col-span-2">
            <AuthInput
              id="register-email"
              label="Email"
              icon={Mail}
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              error={errors.email}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>

          <AuthInput
            id="register-password"
            label="Password"
            icon={Lock}
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            error={errors.password}
            placeholder="Create a password"
            autoComplete="new-password"
            rightSlot={
              <EyeToggle
                visible={showPassword}
                onClick={() => setShowPassword((current) => !current)}
              />
            }
          />

          <AuthInput
            id="register-confirm"
            label="Confirm password"
            icon={Lock}
            type={showConfirm ? "text" : "password"}
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            error={errors.confirmPassword}
            placeholder="Re-enter password"
            autoComplete="new-password"
            rightSlot={
              <EyeToggle
                visible={showConfirm}
                onClick={() => setShowConfirm((current) => !current)}
              />
            }
          />
        </div>

        <ul className="mb-1 flex min-h-[2.5rem] flex-wrap content-start gap-x-4 gap-y-1.5 xl:min-h-[1.25rem]">
          {checks.map(renderRule)}
        </ul>

        <p className="mb-3 mt-2 min-h-[1.25rem] text-center text-xs text-red-300">
          {serverError}
        </p>

        {successMessage && (
          <p className="mb-3 text-center text-xs text-green-300">
            {successMessage}
          </p>
        )}

        <motion.button
          type="submit"
          disabled={submitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-background transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Creating account..." : "Create account"}
        </motion.button>
      </form>

      <p className="mt-5 text-center text-sm text-white/60">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-accent transition hover:text-white"
        >
          Login
        </Link>
      </p>
    </AuthShell>
  );
}
