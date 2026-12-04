package com.example.Ott.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

// Security rules only for the three personalization modules.
// TEMPORARY: open to everyone until Tom's login (token) is ready.
// After that, the user id should come from the token and these URLs must require login.
@Configuration
public class PersonalizationSecurityConfig {

    @Bean
    @Order(3)
    public SecurityFilterChain personalizationFilterChain(HttpSecurity http) throws Exception {
        http
                .securityMatcher("/api/recently-viewed/**", "/api/preferences/**", "/api/recommendations/**")
                .cors(Customizer.withDefaults())
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth.anyRequest().permitAll());
        return http.build();
    }
}
