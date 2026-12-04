package com.example.Ott.repository;

import com.example.Ott.entity.UserPreference;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserPreferenceRepository extends JpaRepository<UserPreference, Long> {

    // the preferences of one user, if they saved any
    Optional<UserPreference> findByUserId(Long userId);
}
