package com.example.Ott.auth;

public class EmailDeliveryUnavailableException extends RuntimeException {

	public EmailDeliveryUnavailableException() {
		super("Password recovery email delivery is not configured. Please contact support.");
	}
}
