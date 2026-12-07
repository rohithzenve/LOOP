
import { useState } from "react";
import "./OTPVerification.css";

function OTPVerification({
  email,
  countdown,
  hasCode,
  isSending,
  isVerifying,
  error,
  onClose,
  onResend,
  onVerify,
}) {
  const [code, setCode] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (code.length !== 6) {
      return;
    }

    onVerify(code);
  };

  const maskedEmail = email.replace(
    /^(.{1,2})[^@]*(@.*)$/,
    "$1•••$2"
  );

  return (
    <div
      className="otp-modal-backdrop"
      onMouseDown={(event) => {
        if (
          event.target === event.currentTarget &&
          !isVerifying &&
          !isSending
        ) {
          onClose();
        }
      }}
    >
      <section
        className="otp-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="otp-title"
        aria-describedby="otp-description"
      >
        <button
          className="otp-close"
          type="button"
          onClick={onClose}
          disabled={isVerifying || isSending}
          aria-label="Close verification dialog"
        >
          ×
        </button>

        <div className="otp-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <rect x="4" y="6" width="16" height="12" rx="2" />
            <path d="m5 8 7 5 7-5" />
          </svg>
        </div>

        <p className="otp-eyebrow">EMAIL VERIFICATION</p>

        <h2 id="otp-title">Check your email</h2>

        <p id="otp-description" className="otp-description">
          Enter the 6-digit verification code sent to{" "}
          <strong>{maskedEmail}</strong>.
        </p>

        <form className="otp-form" onSubmit={handleSubmit}>
          <label htmlFor="verification-code">
            Verification code
          </label>

          <input
            id="verification-code"
            name="code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            placeholder="000000"
            value={code}
            onChange={(event) =>
              setCode(
                event.target.value.replace(/\D/g, "").slice(0, 6)
              )
            }
            required
            disabled={!hasCode || isSending}
            autoFocus={hasCode}
          />

          {error && (
            <p className="otp-error" role="alert">
              {error}
            </p>
          )}

          <button
            className="otp-verify-button"
            type="submit"
            disabled={
              !hasCode ||
              isVerifying ||
              isSending ||
              code.length !== 6
            }
          >
            {isVerifying ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        <div className="otp-resend-row">
          {countdown > 0 ? (
            <p aria-live="polite">
              Resend code in <strong>{countdown}s</strong>
            </p>
          ) : (
            <>
              <span>Didn't receive the code?</span>
              <button
                type="button"
                onClick={() => {
                  setCode("");
                  onResend();
                }}
                disabled={isSending}
              >
                {isSending ? "Sending..." : "Resend code"}
              </button>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default OTPVerification;
