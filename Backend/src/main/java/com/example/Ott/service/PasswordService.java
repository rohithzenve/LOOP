package com.example.Ott.service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.HexFormat;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.Ott.dto.ForgotPasswordRequest;
import com.example.Ott.dto.ResetPasswordRequest;
import com.example.Ott.dto.VerifyOtpRequest;
import com.example.Ott.entity.PasswordResetOtp;
import com.example.Ott.entity.User;
import com.example.Ott.repository.PasswordResetOtpRepository;
import com.example.Ott.repository.UserRepository;

@Service
public class PasswordService {

    private static final String GENERIC_MESSAGE =
            "If the account exists, an OTP will be sent.";

    private static final int RESEND_COOLDOWN_SECONDS = 60;

    private final UserRepository userRepository;
      private final PasswordResetOtpRepository otpRepository;
    private final PasswordEncoder passwordEncoder;
        private final OtpMailService otpMailService;
    private final SecureRandom random = new SecureRandom();

    @Value("${app.otp.expiration}")
    private int otpExpiration;

    @Value("${app.reset.expiration}")
    private int resetExpiration;

    public PasswordService(
            UserRepository userRepository,
            PasswordResetOtpRepository otpRepository,
            PasswordEncoder passwordEncoder,
            OtpMailService otpMailService) {

        this.userRepository = userRepository;
        this.otpRepository = otpRepository;
        this.passwordEncoder = passwordEncoder;
        this.otpMailService = otpMailService;
    }

    private String sha256(String value) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            return HexFormat.of().formatHex(
                    md.digest(value.getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }

    @Transactional
    public String forgotPassword(ForgotPasswordRequest request) {

        String email = request.email().trim().toLowerCase();

        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null || user.getPassword() == null) {
            return GENERIC_MESSAGE;
        }
  
        PasswordResetOtp last = otpRepository
                .findTopByUserIdOrderByIdDesc(user.getId())
                .orElse(null);

        if (last != null && last.getCreatedAt() != null
                && last.getCreatedAt().isAfter(
                        LocalDateTime.now().minusSeconds(RESEND_COOLDOWN_SECONDS))) {
            return GENERIC_MESSAGE;
        }

        otpRepository.invalidateAllForUser(user.getId());

        String otp = String.format("%06d", random.nextInt(1000000));

        PasswordResetOtp record = new PasswordResetOtp();
        record.setUser(user);
        record.setOtpHash(passwordEncoder.encode(otp));
        record.setExpiresAt(LocalDateTime.now().plusMinutes(otpExpiration));
        record.setAttempts(0);
        record.setUsed(false);

        otpRepository.save(record);
     
        otpMailService.send(user.getEmail(), user.getFullName(), otp, otpExpiration);

        return GENERIC_MESSAGE;
    }

    @Transactional(noRollbackFor = IllegalArgumentException.class)
    public String verifyOtp(VerifyOtpRequest request) {

        String email = request.email().trim().toLowerCase();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("Invalid OTP"));

        PasswordResetOtp record = otpRepository
                .findTopByUserIdAndUsedFalseOrderByIdDesc(user.getId())
                .orElseThrow(() ->
                        new IllegalArgumentException("Invalid OTP"));

        if (record.getExpiresAt() == null ||
                !record.getExpiresAt().isAfter(LocalDateTime.now())) {

            record.setUsed(true);
            otpRepository.save(record);
            throw new IllegalArgumentException("OTP expired");
        }

        if (record.getAttempts() >= 5) {
            record.setUsed(true);
            otpRepository.save(record);
            throw new IllegalArgumentException("Maximum OTP attempts reached");
        }

        if (!passwordEncoder.matches(request.otp(), record.getOtpHash())) {
            record.setAttempts(record.getAttempts() + 1);
            otpRepository.save(record);
            throw new IllegalArgumentException("Invalid OTP");
        }

        record.setUsed(true);

        byte[] tokenBytes = new byte[32];
        random.nextBytes(tokenBytes);

        String resetToken = Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(tokenBytes);

        record.setResetTokenHash(sha256(resetToken));
        record.setResetTokenExpiresAt(
                LocalDateTime.now().plusMinutes(resetExpiration));

        otpRepository.save(record);

        return resetToken;
    }

    @Transactional
    public String resetPassword(ResetPasswordRequest request) {

        if (!request.newPassword().equals(request.confirmPassword())) {
            throw new IllegalArgumentException("Passwords do not match");
        }

        PasswordResetOtp record = otpRepository
                .findByResetTokenHash(sha256(request.resetToken()))
                .filter(r -> r.getResetTokenExpiresAt() != null
                        && r.getResetTokenExpiresAt().isAfter(LocalDateTime.now()))
                .orElseThrow(() ->
                        new IllegalArgumentException("Invalid or expired reset token"));

        User user = record.getUser();

        user.setPassword(passwordEncoder.encode(request.newPassword()));
       
        user.setTokenVersion(user.getTokenVersion() + 1);

        userRepository.save(user);
   
        otpRepository.invalidateAllForUser(user.getId());
        return "Password reset successful";
    }
}