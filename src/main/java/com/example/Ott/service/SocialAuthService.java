
package com.example.Ott.service;

import java.util.List;
import java.util.Set;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.Ott.dto.AuthResponse;
import com.example.Ott.entity.SocialAccount;
import com.example.Ott.entity.User;
import com.example.Ott.repository.SocialAccountRepository;
import com.example.Ott.repository.UserRepository;
import com.example.Ott.security.JwtService;

@Service
public class SocialAuthService {

    private final UserRepository userRepository;
    private final SocialAccountRepository socialRepository;
    private final JwtService jwtService;
    private final JwtDecoder googleDecoder;
    private final String googleClientId;

    public SocialAuthService(
            UserRepository userRepository,
            SocialAccountRepository socialRepository,
            JwtService jwtService,
            @Qualifier("googleDecoder") JwtDecoder googleDecoder,
            @Value("${app.oauth.google.client-id:}") String googleClientId) {

        this.userRepository = userRepository;
        this.socialRepository = socialRepository;
        this.jwtService = jwtService;
        this.googleDecoder = googleDecoder;
        this.googleClientId = googleClientId;
    }

    @Transactional
    public AuthResponse googleLogin(String idToken, String fullName) {

        if (googleClientId == null || googleClientId.isBlank()) {
            throw new IllegalStateException(
                "Google Client ID is not configured"
            );
        }

        if (idToken == null || idToken.isBlank()) {
            throw new IllegalArgumentException(
                "Google ID token is required"
            );
        }

        Jwt jwt;

        try {
            jwt = googleDecoder.decode(idToken);
        } catch (JwtException e) {
            throw new IllegalArgumentException(
                "Invalid or expired Google ID token"
            );
        }

        return processGoogleLogin(jwt, fullName);
    }

    private AuthResponse processGoogleLogin(
            Jwt jwt, String requestName) {

        // Verify Google issuer
        String issuer = jwt.getIssuer() != null
                ? jwt.getIssuer().toString()
                : null;

        Set<String> validIssuers = Set.of(
            "https://accounts.google.com",
            "accounts.google.com"
        );

        if (issuer == null || !validIssuers.contains(issuer)) {
            throw new IllegalArgumentException(
                "Invalid Google token issuer"
            );
        }

        // Verify Google client ID / audience
        List<String> audiences = jwt.getAudience();

        if (audiences == null ||
                !audiences.contains(googleClientId)) {
            throw new IllegalArgumentException(
                "Invalid Google token audience"
            );
        }

        // Google unique user ID
        String providerId = jwt.getSubject();

        if (providerId == null || providerId.isBlank()) {
            throw new IllegalArgumentException(
                "Invalid Google account"
            );
        }

        // Check existing social account
        SocialAccount existing = socialRepository
                .findByProviderAndProviderUserId(
                    "GOOGLE", providerId
                )
                .orElse(null);

        User user;

        if (existing != null) {

            user = existing.getUser();

        } else {

            // Get Google email
            String email = jwt.getClaimAsString("email");

            Object emailVerified =
                    jwt.getClaims().get("email_verified");

            boolean verified =
                    Boolean.TRUE.equals(emailVerified)
                    || "true".equalsIgnoreCase(
                        String.valueOf(emailVerified)
                    );

            if (email == null || email.isBlank() || !verified) {
                throw new IllegalArgumentException(
                    "Verified Google email is required"
                );
            }

            email = email.trim().toLowerCase();

            // Check existing user
            user = userRepository.findByEmail(email)
                    .orElse(null);

            // Create new user
            if (user == null) {

                String name = jwt.getClaimAsString("name");

                if (name == null || name.isBlank()) {
                    name = requestName;
                }

                if (name == null || name.isBlank()) {
                    name = email.split("@")[0];
                }

                user = new User();
                user.setFullName(name.trim());
                user.setEmail(email);

                user = userRepository.save(user);
            }

            // Save Google social account
            SocialAccount account = new SocialAccount();

            account.setUser(user);
            account.setProvider("GOOGLE");
            account.setProviderUserId(providerId);

            socialRepository.save(account);
        }

        // Generate application JWT
        String token = jwtService.generateToken(user);

        return new AuthResponse(
            "Social login successful",
            token,
            user.getId(),
            user.getFullName(),
            user.getEmail()
        );
    }
}
