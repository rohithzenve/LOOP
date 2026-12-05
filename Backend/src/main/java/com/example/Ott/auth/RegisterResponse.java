package com.example.Ott.auth;

public record RegisterResponse(
		Long id,
		String fullName,
		String email,
		String message
) {
}
