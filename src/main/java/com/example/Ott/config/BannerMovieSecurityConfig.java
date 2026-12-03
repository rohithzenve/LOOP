
package com.example.Ott.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

/**
 * Security rules ONLY for /api/banner-movies/** (and /error, so that the real
 * error status such as 404 is shown instead of a misleading 403).
 *
 * Separate chain limited by securityMatcher, so it does not replace the
 * team's main SecurityConfig.
 */
@Configuration
public class BannerMovieSecurityConfig {

    @Bean
    @Order(1)   // checked before the team's main chain
    public SecurityFilterChain bannerMovieFilterChain(HttpSecurity http) throws Exception {
        http
                .securityMatcher("/api/banner-movies/**", "/error")
                .cors(Customizer.withDefaults())
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/error").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/banner-movies/**").permitAll()
                        .anyRequest().authenticated())
                .httpBasic(Customizer.withDefaults());
        return http.build();
    }
}
