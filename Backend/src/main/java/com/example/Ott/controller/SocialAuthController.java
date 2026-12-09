
package com.example.Ott.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Ott.dto.SocialLoginRequest;
import com.example.Ott.service.SocialAuthService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/social")
public class SocialAuthController {

    private final SocialAuthService socialAuthService;

    public SocialAuthController(SocialAuthService socialAuthService) {
        this.socialAuthService = socialAuthService;
    }

    @PostMapping("/google")
    public ResponseEntity<?> googleLogin(
            @Valid @RequestBody SocialLoginRequest request) {

        return ResponseEntity.ok(
            socialAuthService.googleLogin(
                request.idToken(),
                request.fullName()
            )
        );
    }
}
