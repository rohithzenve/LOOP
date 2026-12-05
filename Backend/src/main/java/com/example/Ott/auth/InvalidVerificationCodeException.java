package com.example.Ott.auth;

public class InvalidVerificationCodeException extends RuntimeException {

	public InvalidVerificationCodeException() {
		super("The verification code is invalid or expired. Request a new code and try again.");
	}
}
