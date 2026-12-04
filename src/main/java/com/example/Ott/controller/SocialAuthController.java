package com.example.Ott.controller;



import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.Ott.dto.SocialLoginRequest;
import com.example.Ott.service.SocialAuthService;


@RestController
@RequestMapping("/api/social")
public class SocialAuthController {

    private final SocialAuthService socialAuthService;

    public SocialAuthController(
            SocialAuthService socialAuthService) {

        this.socialAuthService = socialAuthService;
    }

    @PostMapping("/google")
    public ResponseEntity<?> googleLogin(
            @Valid @RequestBody SocialLoginRequest request) {

    	return ResponseEntity.ok(socialAuthService.googleLogin(request.idToken(), request.fullName()));
    }

    @PostMapping("/apple")
    public ResponseEntity<?> appleLogin(
            @Valid @RequestBody SocialLoginRequest request) {

    	return ResponseEntity.ok(socialAuthService.appleLogin(request.idToken(), request.fullName()));
    }
}
