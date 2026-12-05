package com.example.Ott.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record PasswordResetCompletionRequest(
		@NotBlank @Email @Size(max = 254) String email,
		@NotBlank @Size(max = 128) String resetToken,
		@NotBlank @Size(min = 8, max = 128) String newPassword
) {
}
