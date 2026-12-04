package com.example.Ott.controller;

import com.example.Ott.dto.PreferenceRequest;
import com.example.Ott.entity.UserPreference;
import com.example.Ott.service.UserPreferenceService;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// URLs start with /api/preferences
@RestController
@RequestMapping("/api/preferences")
@CrossOrigin(origins = "*")
public class UserPreferenceController {

    private final UserPreferenceService service;

    public UserPreferenceController(UserPreferenceService service) {
        this.service = service;
    }

    // PUT /api/preferences/1  with a JSON body -> save the preferences of user 1
    @PutMapping("/{userId}")
    public UserPreference save(@PathVariable Long userId, @RequestBody PreferenceRequest request) {
        return service.save(userId, request);
    }

    // GET /api/preferences/1  -> read the preferences of user 1
    @GetMapping("/{userId}")
    public UserPreference get(@PathVariable Long userId) {
        return service.get(userId);
    }
}
