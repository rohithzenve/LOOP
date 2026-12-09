import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  requestOtp,
  resetPassword,
  verifyOtp,
} from "../api/services/authService";
import {
  countPassed,
  getPasswordChecks,
  getStrength,
} from "../utils/passwordRules";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const OTP_LENGTH = 6;
const RESEND_SECONDS = 60;

const HEADINGS = {
  email: {
    title: "Forgot password?",
    text: "Enter your registered email and we will send you a verification code.",
  },
  otp: {
    title: "Verify your email",
    text: "",
  },
  reset: {
    title: "Create new password",
    text: "Choose a strong password you have not used before.",
  },
  done: {
    title: "Password updated",
    text: "Your password has been changed. Redirecting you to login.",
  },
};

function maskEmail(email) {
  const parts = email.split("@");
  const name = parts[0];
  const domain = parts[1];

  let visible = name.slice(0, 2);
  if (name.length <= 2) {
    visible = name.slice(0, 1);
  }

  return visible + "***@" + domain;
}

function PasswordInput({
  id,
  label,
  value,
  onChange,
  visible,
  onToggle,
  placeholder,
  error,
}) {
  let borderClass = "border-line focus:border-primary focus:ring-primary";
  if (error) {
    borderClass = "border-red-500/60 focus:border-red-500 focus:ring-red-500";
  }

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-muted">
        {label}
      </label>
      <div className="relative">
        <Lock
          size={18}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          autoComplete="new-password"
          placeholder={placeholder}
          className={
            "w-full rounded-xl border bg-background/60 py-3 pl-11 pr-12 text-foreground outline-none transition placeholder:text-muted focus:ring-1 " +
            borderClass
          }
        />
        <button
          type="button"
          onClick={onToggle}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted transition hover:text-foreground"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const inputsRef = useRef([]);

  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [digits, setDigits] = useState(new Array(OTP_LENGTH).fill(""));
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [confirmError, setConfirmError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const checks = getPasswordChecks(newPassword);
  const score = countPassed(checks);
  const strength = getStrength(score);

  useEffect(
    function () {
      if (secondsLeft <= 0) {
        return;
      }

      const timer = setTimeout(function () {
        setSecondsLeft(secondsLeft - 1);
      }, 1000);

      return function () {
        clearTimeout(timer);
      };
    },
    [secondsLeft]
  );

  useEffect(
    function () {
      if (step === "otp" && inputsRef.current[0]) {
        inputsRef.current[0].focus();
      }
    },
    [step]
  );

  useEffect(
    function () {
      if (step !== "done") {
        return;
      }

      const timer = setTimeout(function () {
        navigate("/login");
      }, 2500);

      return function () {
        clearTimeout(timer);
      };
    },
    [step, navigate]
  );

  function handleEmailChange(event) {
    setEmail(event.target.value);
  }

  function handleDigitChange(index, event) {
    const value = event.target.value.replace(/[^0-9]/g, "");
    const updated = digits.slice();
    updated[index] = value.slice(-1);
    setDigits(updated);

    if (value && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1].focus();
    }
  }

  function handleDigitKeyDown(index, event) {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  }

  function handlePaste(event) {
    event.preventDefault();

    const pasted = event.clipboardData
      .getData("text")
      .replace(/[^0-9]/g, "")
      .slice(0, OTP_LENGTH);

    if (!pasted) {
      return;
    }

    const updated = new Array(OTP_LENGTH).fill("");
    for (let i = 0; i < pasted.length; i++) {
      updated[i] = pasted[i];
    }

    setDigits(updated);

    let focusIndex = pasted.length;
    if (focusIndex > OTP_LENGTH - 1) {
      focusIndex = OTP_LENGTH - 1;
    }
    inputsRef.current[focusIndex].focus();
  }

  function handleNewPasswordChange(event) {
    setNewPassword(event.target.value);
  }

  function handleConfirmChange(event) {
    setConfirmPassword(event.target.value);
  }

  function toggleShowNew() {
    setShowNew(!showNew);
  }

  function toggleShowConfirm() {
    setShowConfirm(!showConfirm);
  }

  function goToEmailStep() {
    setStep("email");
    setError("");
    setDigits(new Array(OTP_LENGTH).fill(""));
  }

  async function handleSendOtp(event) {
    event.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      await requestOtp(cleanEmail);
      setEmail(cleanEmail);
      setDigits(new Array(OTP_LENGTH).fill(""));
      setSecondsLeft(RESEND_SECONDS);
      setStep("otp");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResend() {
    if (secondsLeft > 0) {
      return;
    }

    setError("");

    try {
      await requestOtp(email);
      setDigits(new Array(OTP_LENGTH).fill(""));
      setSecondsLeft(RESEND_SECONDS);
      inputsRef.current[0].focus();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleVerifyOtp(event) {
    event.preventDefault();

    const otp = digits.join("");

    if (otp.length < OTP_LENGTH) {
      setError("Please enter the 6 digit code.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      await verifyOtp(email, otp);
      setStep("reset");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleReset(event) {
    event.preventDefault();

    if (score < checks.length) {
      setError("Password does not meet all the requirements.");
      return;
    }

    if (confirmPassword !== newPassword) {
      setError("");
      setConfirmError("Passwords do not match.");
      return;
    }

    setError("");
    setConfirmError("");
    setSubmitting(true);

    try {
      await resetPassword(email, digits.join(""), newPassword);
      setStep("done");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function renderDigitBox(digit, index) {
    function onChange(event) {
      handleDigitChange(index, event);
    }

    function onKeyDown(event) {
      handleDigitKeyDown(index, event);
    }

    function setRef(element) {
      inputsRef.current[index] = element;
    }

    return (
      <input
        key={index}
        ref={setRef}
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={1}
        value={digit}
        onChange={onChange}
        onKeyDown={onKeyDown}
        onPaste={handlePaste}
        aria-label={"Digit " + (index + 1)}
        className="h-12 w-11 rounded-xl border border-line bg-background/60 text-center text-xl font-semibold text-foreground outline-none transition focus:border-primary focus:ring-1 focus:ring-primary sm:h-14 sm:w-12"
      />
    );
  }

  function renderCheck(item) {
    let rowClass = "text-muted";
    let icon = <X size={14} />;

    if (item.passed) {
      rowClass = "text-green-400";
      icon = <Check size={14} />;
    }

    return (
      <li
        key={item.label}
        className={"flex items-center gap-2 text-xs " + rowClass}
      >
        {icon}
        {item.label}
      </li>
    );
  }

  function renderBar(index) {
    let barClass = "bg-line";
    if (index < score) {
      barClass = strength.color;
    }

    return (
      <span
        key={index}
        className={"h-1.5 flex-1 rounded-full transition-colors " + barClass}
      />
    );
  }

  const barIndexes = [0, 1, 2, 3, 4];

  let errorBox = null;
  if (error) {
    errorBox = (
      <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400">
        {error}
      </p>
    );
  }

  let submitText = "Send OTP";
  if (submitting) {
    submitText = "Sending...";
  }

  let verifyText = "Verify code";
  if (submitting) {
    verifyText = "Verifying...";
  }

  let resetText = "Update password";
  if (submitting) {
    resetText = "Updating...";
  }

  let resendContent = (
    <button
      type="button"
      onClick={handleResend}
      className="font-semibold text-primary transition hover:text-accent"
    >
      Resend code
    </button>
  );
  if (secondsLeft > 0) {
    resendContent = (
      <span className="text-muted">Resend code in {secondsLeft}s</span>
    );
  }

  const buttonClass =
    "w-full rounded-xl bg-primary py-3 font-semibold text-background transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60";

  let content = null;

  if (step === "email") {
    content = (
      <form onSubmit={handleSendOtp} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="forgot-email"
            className="mb-1.5 block text-sm text-muted"
          >
            Email
          </label>
          <div className="relative">
            <Mail
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              id="forgot-email"
              type="email"
              value={email}
              onChange={handleEmailChange}
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-line bg-background/60 py-3 pl-11 pr-4 text-foreground outline-none transition placeholder:text-muted focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        {errorBox}

        <motion.button
          type="submit"
          disabled={submitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={buttonClass}
        >
          {submitText}
        </motion.button>
      </form>
    );
  }

  if (step === "otp") {
    content = (
      <form onSubmit={handleVerifyOtp} noValidate className="space-y-6">
        <p className="text-center text-sm text-muted">
          We sent a 6 digit code to{" "}
          <span className="font-semibold text-foreground">
            {maskEmail(email)}
          </span>
        </p>

        <div className="flex justify-center gap-2 sm:gap-3">
          {digits.map(renderDigitBox)}
        </div>

        {errorBox}

        <motion.button
          type="submit"
          disabled={submitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={buttonClass}
        >
          {verifyText}
        </motion.button>

        <div className="space-y-2 text-center text-sm">
          <p>{resendContent}</p>
          <button
            type="button"
            onClick={goToEmailStep}
            className="text-muted transition hover:text-primary"
          >
            Not your email? Change it
          </button>
        </div>
      </form>
    );
  }

  if (step === "reset") {
    let passwordHelp = null;
    if (newPassword.length > 0) {
      passwordHelp = (
        <div>
          <div className="mb-2 flex items-center gap-1.5">
            {barIndexes.map(renderBar)}
            <span className={"ml-2 text-xs font-medium " + strength.text}>
              {strength.label}
            </span>
          </div>
          <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {checks.map(renderCheck)}
          </ul>
        </div>
      );
    }

    content = (
      <form onSubmit={handleReset} noValidate className="space-y-4">
        <PasswordInput
          id="new-password"
          label="New password"
          value={newPassword}
          onChange={handleNewPasswordChange}
          visible={showNew}
          onToggle={toggleShowNew}
          placeholder="Create a strong password"
        />

        {passwordHelp}

        <PasswordInput
          id="confirm-new-password"
          label="Confirm password"
          value={confirmPassword}
          onChange={handleConfirmChange}
          visible={showConfirm}
          onToggle={toggleShowConfirm}
          placeholder="Re-enter your password"
          error={confirmError}
        />

        {errorBox}

        <motion.button
          type="submit"
          disabled={submitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={buttonClass}
        >
          {resetText}
        </motion.button>
      </form>
    );
  }

  if (step === "done") {
    content = (
      <div className="space-y-6 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary text-background"
        >
          <ShieldCheck size={32} />
        </motion.div>

        <Link to="/login" className={"block " + buttonClass}>
          Go to login
        </Link>
      </div>
    );
  }

  const heading = HEADINGS[step];

  let backLink = null;
  if (step === "email") {
    backLink = (
      <Link
        to="/login"
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted transition hover:text-primary"
      >
        <ArrowLeft size={16} />
        Back to login
      </Link>
    );
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-4 py-10">
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.1 }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/login-bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />

      <span className="absolute left-6 top-5 z-10 text-2xl font-black tracking-[0.3em] text-primary md:left-14">
        LOOP
      </span>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md rounded-2xl border border-line bg-card/80 p-8 shadow-2xl shadow-black/60 backdrop-blur-xl"
      >
        {backLink}

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <div className="mb-7 text-center">
              <h1 className="text-3xl font-bold text-foreground">
                {heading.title}
              </h1>
              {heading.text && (
                <p className="mt-2 text-sm text-muted">{heading.text}</p>
              )}
            </div>

            {content}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </main>
  );
}