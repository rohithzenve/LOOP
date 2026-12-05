package com.example.Ott.auth;

public class EmailDeliveryFailedException extends RuntimeException {

	public EmailDeliveryFailedException() {
		super("The verification email could not be sent. Please try again later.");
	}
}
