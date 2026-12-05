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


@RestController
@RequestMapping("/api/preferences")
@CrossOrigin(origins = "*")
public class UserPreferenceController {

    private final UserPreferenceService service;

    public UserPreferenceController(UserPreferenceService service) {
        this.service = service;
    }

    @PutMapping("/{userId}")
    public UserPreference save(@PathVariable Long userId, @RequestBody PreferenceRequest request) {
        return service.save(userId, request);
    }

    @GetMapping("/{userId}")
    public UserPreference get(@PathVariable Long userId) {
        return service.get(userId);
    }
}
