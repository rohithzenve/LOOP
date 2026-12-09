package com.example.Ott.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.Ott.dto.AuthResponse;
import com.example.Ott.dto.LoginRequest;
import com.example.Ott.dto.RegisterRequest;
import com.example.Ott.entity.User;
import com.example.Ott.repository.UserRepository;
import com.example.Ott.security.JwtService;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final SubProfileService subProfileService;      

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            SubProfileService subProfileService) {       

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.subProfileService = subProfileService;        
    }

    @Transactional
    public String register(RegisterRequest request) {

        String email = request.email().trim().toLowerCase();
        if (!request.password().equals(
                request.confirmPassword())) {

            throw new IllegalArgumentException(
                    "Passwords do not match");
        }

        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                    "Email already registered");
        }
        User user = new User();
        user.setFullName(request.fullName().trim());
        user.setEmail(email);
        user.setPassword(
                passwordEncoder.encode(request.password()));

        User saved = userRepository.save(user);            
        subProfileService.createDefaultProfile(saved);      

        return "Registration successful";
    }
    public AuthResponse login(LoginRequest request) {

        String email = request.email().trim().toLowerCase();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Invalid email or password"));

        if (user.getPassword() == null ||
                !passwordEncoder.matches(
                        request.password(), user.getPassword())) {

            throw new IllegalArgumentException(
                    "Invalid email or password");
        }

        String token = jwtService.generateToken(user);
        return new AuthResponse(
                "Login successful",
                token,
                user.getId(),
                user.getFullName(),
                user.getEmail()
        );
    }

    @Transactional
    public String logout(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        user.setTokenVersion(user.getTokenVersion() + 1);
        userRepository.save(user);

        return "Logout successful";
    
}
    // login() and logout() apdiye vittudunga, maatha vendaam
}