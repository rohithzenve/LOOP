package com.example.Ott.auth;

public class InvalidPasswordResetTokenException extends RuntimeException {

	public InvalidPasswordResetTokenException() {
		super("Password reset authorization is invalid or expired. Verify your email again.");
	}
}
