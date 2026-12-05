package com.example.Ott.auth;

public record LoginResponse(
		String accessToken,
		String tokenType,
		long expiresIn,
		UserInfo user
) {
	public record UserInfo(Long id, String fullName, String email) {
	}
}
