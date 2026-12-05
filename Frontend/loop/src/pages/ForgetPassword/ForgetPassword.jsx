import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import client from "../../api/client";
import { ENDPOINTS } from "../../api/endpoints";
import OTPVerification from "../OTPVerification/OTPVerification.jsx";
import "./ForgetPassword.css";

const RESEND_DELAY_SECONDS = 60;

function ForgetPassword() {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState(location.state?.email ?? "");
  const [countdown, setCountdown] = useState(0);
  const [isSending, setIsSending] = useState(false);
  const [hasRequestedCode, setHasRequestedCode] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationError, setVerificationError] = useState("");
  const [requestNumber, setRequestNumber] = useState(0);

  useEffect(() => {
    if (countdown === 0) return undefined;

    const timerId = window.setTimeout(
      () => setCountdown((remaining) => Math.max(remaining - 1, 0)),
      1000,
    );
    return () => window.clearTimeout(timerId);
  }, [countdown]);

  const requestCode = async () => {
    setIsSending(true);
    setError("");
    setVerificationError("");
    setMessage("");

    try {
      const response = await client.post(ENDPOINTS.AUTH.REQUEST_PASSWORD_RESET_CODE, {
        email: email.trim(),
      });
      setHasRequestedCode(true);
      setCountdown(RESEND_DELAY_SECONDS);
      setMessage(response.data.message);
      setIsVerificationOpen(true);
      setRequestNumber((number) => number + 1);
    } catch (requestError) {
      const responseMessage =
        requestError.response?.data?.message ?? requestError.response?.data?.detail;
      const errorMessage =
        responseMessage ||
          (requestError.response
            ? "We couldn't send a verification code. Please try again."
            : "Cannot reach the password recovery service. Please try again later.");
      setError(errorMessage);
      setVerificationError(errorMessage);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (hasRequestedCode) {
      setIsVerificationOpen(true);
      return;
    }
    setIsVerificationOpen(true);
    await requestCode();
  };

  const handleVerify = async (code) => {
    setIsVerifying(true);
    setVerificationError("");
    try {
      const response = await client.post(ENDPOINTS.AUTH.VERIFY_PASSWORD_RESET_CODE, {
        email: email.trim(),
        code,
      });
      if (!response.data.resetToken) {
        setVerificationError("Password reset authorization was not returned. Request a new code.");
        return;
      }
      navigate("/create-new-password", {
        state: { email: email.trim(), resetToken: response.data.resetToken },
      });
    } catch (requestError) {
      const responseMessage =
        requestError.response?.data?.message ?? requestError.response?.data?.detail;
      setVerificationError(
        responseMessage ||
          (requestError.response
            ? "The code could not be verified. Please check it and try again."
            : "Cannot reach the verification service. Please try again later."),
      );
    } finally {
      setIsVerifying(false);
    }
  };

  const maskedEmail = email.trim().replace(/^(.{1,2})[^@]*(@.*)$/, "$1•••$2");

  return (
    <main className="forgot-password-page">
      <section className="forgot-password-card" aria-labelledby="forgot-password-title">
        <Link className="forgot-password-brand" to="/login" aria-label="Return to LOOP sign in">
          <span className="forgot-password-brand-mark" aria-hidden="true">L</span>
          <span>LOOP</span>
        </Link>

        <header className="forgot-password-heading">
          <p className="forgot-password-eyebrow">ACCOUNT RECOVERY</p>
          <h1 id="forgot-password-title">Forgot your password?</h1>
          <p className="forgot-password-description">
            Enter the email address linked to your LOOP account and we’ll send you a verification code.
          </p>
        </header>

        <form className="forgot-password-form" onSubmit={handleSubmit}>
          <div className="forgot-password-field">
            <label htmlFor="recovery-email">Email address</label>
            <input
              id="recovery-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              placeholder="you@example.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setMessage("");
                setError("");
                setVerificationError("");
                setHasRequestedCode(false);
                setCountdown(0);
              }}
              required
            />
          </div>

          {message && (
            <p className="forgot-password-message" role="status">
              {message}
              {hasRequestedCode && <span className="forgot-password-email">{maskedEmail}</span>}
            </p>
          )}
          {error && <p className="forgot-password-error" role="alert">{error}</p>}

          <button
            className="forgot-password-submit"
            type="submit"
            disabled={isSending}
          >
            {isSending ? "Sending code..." : hasRequestedCode ? "Verify OTP" : "Send verification code"}
          </button>
        </form>

        <p className="forgot-password-footer">
          <Link to="/login">Back to sign in</Link>
        </p>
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
