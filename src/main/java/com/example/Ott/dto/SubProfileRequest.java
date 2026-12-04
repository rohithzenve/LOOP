package com.example.Ott.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record SubProfileRequest(
        @NotBlank(message = "Profile name is required")
        @Size(max = 20, message = "Name must be 20 characters or less")
        String name,

        String avatar,

        boolean kids) {
}