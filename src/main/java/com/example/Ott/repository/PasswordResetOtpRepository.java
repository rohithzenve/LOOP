package com.example.Ott.repository;





import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.Ott.entity.PasswordResetOtp;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface PasswordResetOtpRepository
        extends JpaRepository<PasswordResetOtp, Long> {
	Optional<PasswordResetOtp> findByResetTokenHash(String resetTokenHash);
	Optional<PasswordResetOtp> findTopByUserIdAndUsedFalseOrderByIdDesc(Long userId);
	Optional<PasswordResetOtp> findTopByUserIdOrderByIdDesc(Long userId);

	@Modifying(clearAutomatically = true, flushAutomatically = true)
	@Query("""
	    update PasswordResetOtp o
	    set o.used = true, o.resetTokenHash = null, o.resetTokenExpiresAt = null
	    where o.user.id = :userId
	""")
	void invalidateAllForUser(@Param("userId") Long userId);
}
