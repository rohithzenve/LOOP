package com.example.Ott.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
		@NotBlank(message = "Full name is required.")
		@Size(max = 120, message = "Full name must be 120 characters or fewer.")
		String fullName,

		@NotBlank(message = "Email address is required.")
		@Email(message = "Enter a valid email address.")
		@Size(max = 254, message = "Email address must be 254 characters or fewer.")
		String email,

		@NotBlank(message = "Password is required.")
		@Size(min = 8, max = 128, message = "Password must be between 8 and 128 characters.")
		String password
) {
}
