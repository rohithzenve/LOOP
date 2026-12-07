import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import client from "../../api/client";
import { ENDPOINTS } from "../../api/endpoints";
import OTPVerification from "../OTPVerification/OTPVerification.jsx";
import "./ForgetPassword.css";

const RESEND_DELAY_SECONDS = 30;

function ForgetPassword() {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState(location.state?.email ?? "");
  const [countdown, setCountdown] = useState(0);
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [hasRequestedCode, setHasRequestedCode] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);
  const [verificationError, setVerificationError] = useState("");
  const [requestNumber, setRequestNumber] = useState(0);

  useEffect(() => {
    if (countdown === 0) return undefined;
    const timer = setTimeout(() => setCountdown((value) => Math.max(value - 1, 0)), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const requestCode = async () => {
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    setIsSending(true);
    setError("");
    setVerificationError("");
    setMessage("");
    try {
      const { data } = await client.post(ENDPOINTS.AUTH.REQUEST_PASSWORD_RESET_CODE, {
        email: email.trim(),
      });
      setHasRequestedCode(true);
      setCountdown(RESEND_DELAY_SECONDS);
      setMessage(data.message || "If an account with that email exists, a verification code has been sent.");
      setIsVerificationOpen(true);
      setRequestNumber((number) => number + 1);
    } catch (requestError) {
      const status = requestError.response?.status;
      const requestMessage =
        requestError.response?.data?.message ||
        requestError.response?.data?.detail ||
        (status === 502
          ? "Couldn't send verification code to your email."
          : status === 503
            ? "Email delivery is not configured or is temporarily unavailable. Please try again later."
            : !requestError.response
              ? "Cannot reach the LOOP backend. Check that it is running, then try again."
              : "We couldn't send the verification code. Please try again.");
      if (isVerificationOpen) setVerificationError(requestMessage);
      else setError(requestMessage);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    requestCode();
  };

  const handleVerify = async (code) => {
    setVerificationError("");
    setIsVerifying(true);
    try {
      const { data } = await client.post(ENDPOINTS.AUTH.VERIFY_PASSWORD_RESET_CODE, {
        email: email.trim(),
        code,
      });
      if (!data.resetToken) {
        setVerificationError("Password reset authorization was not returned. Request a new code.");
        return;
      }
      navigate("/create-new-password", {
        state: { email: email.trim(), resetToken: data.resetToken },
      });
    } catch (verifyError) {
      setVerificationError(verifyError.response?.data?.message || "That code is invalid or expired. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  const maskedEmail = email.trim().replace(/^(.{1,2})[^@]*(@.*)$/, "$1•••$2");

  return (
    <main className="forgot-password-page">
      <section className="forgot-password-card" aria-labelledby="forgot-password-title">
        <Link className="forgot-password-brand" to="/login" aria-label="Return to LOOP sign in">
         
        </Link>
        <header className="forgot-password-heading">
          <p className="forgot-password-eyebrow">ACCOUNT RECOVERY</p>
          <h1 id="forgot-password-title">Forgot your password?</h1>
          <p className="forgot-password-description">
            Enter the Email address linked to your  account.
          </p>
        </header>
        <form className="forgot-password-form" onSubmit={handleSubmit}>
          <div className="forgot-password-field">
            <label htmlFor="recovery-email">Email address</label>
            <input
              id="recovery-email" name="email" type="email" autoComplete="email"
              maxLength={254} placeholder="you@example.com" value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setMessage(""); setError(""); setHasRequestedCode(false);
                setCountdown(0); setIsVerificationOpen(false);
              }} required
            />
          </div>
          {message && <p className="forgot-password-message" role="status">{message} {maskedEmail}</p>}
          {error && <p className="forgot-password-error" role="alert">{error}</p>}
          <button className="forgot-password-submit" type="submit" disabled={isSending}>
            {isSending ? "Sending code..." : "Send verification code"}
          </button>
        </form>
        <p className="forgot-password-footer"><Link to="/login">Back to sign in</Link></p>
      </section>

      {isVerificationOpen && (
        <OTPVerification
          key={requestNumber}
          email={email.trim()}
          countdown={countdown}
          hasCode={hasRequestedCode}
          isSending={isSending}
          isVerifying={isVerifying}
          error={verificationError}
          onClose={() => setIsVerificationOpen(false)}
          onResend={requestCode}
          onVerify={handleVerify}
        />
      )}
    </main>
  );
}

export default ForgetPassword;
