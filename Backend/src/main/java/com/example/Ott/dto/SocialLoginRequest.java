package com.example.Ott.dto;

import jakarta.validation.constraints.NotBlank;

public record SocialLoginRequest(

        @NotBlank
        String idToken,

        String fullName

) {

        
}
