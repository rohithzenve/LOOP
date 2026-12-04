package com.example.Ott.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

// Security rules only for /api/watchlist/**.
// TEMPORARY: it is open to everyone until Tom's login (token) is ready.
// After that, the user id should come from the token and this must require login.
@Configuration
public class WatchlistSecurityConfig {

    @Bean
    @Order(2)
    public SecurityFilterChain watchlistFilterChain(HttpSecurity http) throws Exception {
        http
                .securityMatcher("/api/watchlist/**")
                .cors(Customizer.withDefaults())
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth.anyRequest().permitAll());
        return http.build();
    }
}
