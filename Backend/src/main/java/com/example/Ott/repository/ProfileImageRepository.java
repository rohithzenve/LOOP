package com.example.Ott.repository;



import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.Ott.entity.ProfileImage;

public interface ProfileImageRepository extends JpaRepository<ProfileImage, Long> {
    Optional<ProfileImage> findByUserId(Long userId);
    boolean existsByUserId(Long userId);
}