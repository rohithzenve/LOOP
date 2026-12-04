package com.example.Ott.dto;


import jakarta.validation.constraints.*;

public record ResetPasswordRequest(

        @NotBlank
        String resetToken,

        @NotBlank
        @Size(min = 8, max = 72)
        String newPassword,

        @NotBlank
        String confirmPassword

) {}
