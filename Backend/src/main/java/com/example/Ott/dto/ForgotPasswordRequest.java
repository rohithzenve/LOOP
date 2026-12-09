package com.example.Ott.dto;



import jakarta.validation.constraints.*;

public record ForgotPasswordRequest(

        @NotBlank
        @Email
        String email

) {
	
}
