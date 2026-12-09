    package com.example.Ott.controller;


    import java.util.Map;

import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.PostMapping;
    import org.springframework.web.bind.annotation.RequestBody;
    import org.springframework.web.bind.annotation.RequestMapping;
    import org.springframework.web.bind.annotation.RestController;

    import com.example.Ott.dto.ForgotPasswordRequest;
    import com.example.Ott.dto.ResetPasswordRequest;
import com.example.Ott.dto.VerifyOtpRequest;
import com.example.Ott.service.PasswordService;

import jakarta.validation.Valid;


    @RestController
    @RequestMapping("/api/password")
    public class PasswordController {

        private final PasswordService passwordService;

        public PasswordController(
                PasswordService passwordService) {

            this.passwordService = passwordService;
        }
        
        @PostMapping("/forgot")
        public ResponseEntity<?> forgotPassword(
                @Valid @RequestBody ForgotPasswordRequest request) {

        	   return
        			   ResponseEntity.ok(Map.of("message", passwordService.forgotPassword(request)));
        }

        @PostMapping("/verify-otp")
        public ResponseEntity<?> verifyOtp(
                @Valid @RequestBody VerifyOtpRequest request) {

        	 return 
        			 ResponseEntity.ok(Map.of("resetToken", passwordService.verifyOtp(request)));
        }

        @PostMapping("/reset")
        public ResponseEntity<?> resetPassword(
                @Valid @RequestBody ResetPasswordRequest request) {

            return
            		ResponseEntity.ok(Map.of("message", passwordService.resetPassword(request)));

        }
    }
