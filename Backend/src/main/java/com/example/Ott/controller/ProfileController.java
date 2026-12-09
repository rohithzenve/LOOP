package com.example.Ott.controller;


import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.example.Ott.dto.ProfileRequest;
import com.example.Ott.service.ProfileService;


@RestController
@RequestMapping("/api/user")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(
            Authentication authentication) {

        return ResponseEntity.ok(
                profileService.getProfile(
                        authentication.getName()));
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(
            Authentication authentication,
            @Valid @RequestBody ProfileRequest request) {

        return ResponseEntity.ok(
                profileService.updateProfile(
                        authentication.getName(), request));
    }
}
