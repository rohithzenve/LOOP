package com.example.Ott.auth;

public class PasswordRecoveryRateLimitException extends RuntimeException {

	public PasswordRecoveryRateLimitException() {
		this("Please wait 60 seconds before requesting another verification code.");
	}

	public PasswordRecoveryRateLimitException(String message) {
		super(message);
	}
}
