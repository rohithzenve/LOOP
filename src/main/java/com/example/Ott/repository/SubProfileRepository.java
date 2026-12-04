package com.example.Ott.repository;


import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Ott.entity.SubProfile;

public interface SubProfileRepository extends JpaRepository<SubProfile, Long> {

    List<SubProfile> findByUserIdOrderByIdAsc(Long userId);

    long countByUserId(Long userId);

    Optional<SubProfile> findByIdAndUserId(Long id, Long userId);

    boolean existsByUserIdAndNameIgnoreCase(Long userId, String name);

    boolean existsByUserIdAndNameIgnoreCaseAndIdNot(Long userId, String name, Long id);
}