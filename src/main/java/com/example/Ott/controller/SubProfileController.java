package com.example.Ott.controller;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.example.Ott.dto.SubProfileRequest;
import com.example.Ott.service.SubProfileService;

@RestController
@RequestMapping("/api/profiles")
public class SubProfileController {

    private final SubProfileService service;

    public SubProfileController(SubProfileService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<?> list(Authentication auth) {
        return ResponseEntity.ok(service.list(auth.getName()));
    }

    @PostMapping
    public ResponseEntity<?> create(Authentication auth,
                                    @Valid @RequestBody SubProfileRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(service.create(auth.getName(), req));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(Authentication auth,
                                    @PathVariable Long id,
                                    @Valid @RequestBody SubProfileRequest req) {
        return ResponseEntity.ok(service.update(auth.getName(), id, req));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(Authentication auth, @PathVariable Long id) {
        return ResponseEntity.ok(service.delete(auth.getName(), id));
    }

    @PostMapping("/{id}/select")
    public ResponseEntity<?> select(Authentication auth, @PathVariable Long id) {
        return ResponseEntity.ok(service.select(auth.getName(), id));
    }
}