package com.example.Ott.dto;




public record AuthResponse(
        String message,
        String token,
        Long userId,
        String fullName,
        String email
) {
	
}
