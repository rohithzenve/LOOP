package com.example.Ott.service;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.Ott.dto.AuthResponse;
import com.example.Ott.entity.SocialAccount;
import com.example.Ott.entity.User;
import com.example.Ott.repository.SocialAccountRepository;
import com.example.Ott.repository.UserRepository;
import com.example.Ott.security.JwtService;

import java.util.List;
import java.util.Set;

@Service
public class SocialAuthService {

    private final UserRepository userRepository;
    private final SocialAccountRepository socialRepository;
    private final JwtService jwtService;

    private final JwtDecoder googleDecoder;
    private final JwtDecoder appleDecoder;

    private final String googleClientId;
    private final String appleClientId;

    public SocialAuthService(
            UserRepository userRepository,
            SocialAccountRepository socialRepository,
            JwtService jwtService,
            @Qualifier("googleDecoder") JwtDecoder googleDecoder,
              @Qualifier("appleDecoder") JwtDecoder appleDecoder,
             @Value("${app.oauth.google.client-id}") String googleClientId,
            @Value("${app.oauth.apple.client-id}") String appleClientId) {

          this.userRepository = userRepository;
         this.socialRepository = socialRepository;
         this.jwtService = jwtService;
          this.googleDecoder = googleDecoder;
         this.appleDecoder = appleDecoder;
        this.googleClientId = googleClientId;
        this.appleClientId = appleClientId;
    }

    @Transactional
    public AuthResponse googleLogin(String idToken, String fullName) {
        Jwt jwt = decode(googleDecoder, idToken);
        return processLogin(jwt, "GOOGLE",
                Set.of("https://accounts.google.com", "accounts.google.com"),
                googleClientId, fullName);
    }
    @Transactional
    public AuthResponse appleLogin(String idToken, String fullName) {
        Jwt jwt = decode(appleDecoder, idToken);
        return processLogin(jwt, "APPLE",
                Set.of("https://appleid.apple.com"),
                appleClientId, fullName);
    }

private Jwt decode(JwtDecoder decoder, String token) {
    try {
        return decoder.decode(token);
    } catch (org.springframework.security.oauth2.jwt.JwtException e) {
        throw new IllegalArgumentException("Invalid identity token");
    }
}

private AuthResponse processLogin(Jwt jwt, String provider,
        Set<String> issuers, String expectedAudience, String requestName) {

    if (expectedAudience == null || expectedAudience.isBlank())
        throw new IllegalStateException(provider + " client id not configured");

    String iss = jwt.getIssuer() != null ? jwt.getIssuer().toString()
            : jwt.getClaimAsString("iss");
    if (iss == null || !issuers.contains(iss))
        throw new IllegalArgumentException("Invalid identity provider");

    List<String> aud = jwt.getAudience();
    if (aud == null || !aud.contains(expectedAudience))
        throw new IllegalArgumentException("Invalid token audience");

    String providerId = jwt.getSubject();
    if (providerId == null || providerId.isBlank())
        throw new IllegalArgumentException("Invalid provider account");

    User user;
    SocialAccount existing = socialRepository
            .findByProviderAndProviderUserId(provider, providerId).orElse(null);

    if (existing != null) {
        user = existing.getUser();
    } 
    else {
        String email = jwt.getClaimAsString("email");
        Object ev = jwt.getClaims().get("email_verified");
        boolean verified = Boolean.TRUE.equals(ev) || "true".equalsIgnoreCase(String.valueOf(ev));

        if (email == null || email.isBlank() || !verified)
            throw new IllegalArgumentException("Verified email is required");

            email = email.trim().toLowerCase();

        user = userRepository.findByEmail(email).orElse(null);
        if (user == null) {
            String name = jwt.getClaimAsString("name");
             if (name == null || name.isBlank()) name = requestName;
            if (name == null || name.isBlank()) name = email.split("@")[0];

            user = new User();
              user.setFullName(name.trim());
               user.setEmail(email);
            user = userRepository.save(user);
        }

        SocialAccount account = new SocialAccount();
          account.setUser(user);
         account.setProvider(provider);
           account.setProviderUserId(providerId);
        socialRepository.save(account);
    }

    return new AuthResponse("Social login successful",
            jwtService.generateToken(user), user.getId(),
            user.getFullName(), user.getEmail());
}
}