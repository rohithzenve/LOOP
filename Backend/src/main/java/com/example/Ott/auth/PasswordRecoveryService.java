package com.example.Ott.auth;

import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.time.Instant;
import java.util.Base64;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PasswordRecoveryService {

	private static final long RESEND_DELAY_SECONDS = 60;
	private static final long CODE_VALIDITY_SECONDS = 600;
	private static final int MAX_VERIFICATION_ATTEMPTS = 5;
	private static final String GENERIC_RESPONSE =
			"If an account with that email exists, a verification code has been sent.";

	private final UserAccountRepository userAccountRepository;
	private final ObjectProvider<JavaMailSender> mailSenderProvider;
	private final PasswordEncoder passwordEncoder;
	private final String fromAddress;
	private final boolean emailEnabled;
	private final SecureRandom secureRandom = new SecureRandom();
	private final Map<String, Instant> nextAllowedSendAt = new ConcurrentHashMap<>();
	private final Map<String, IssuedCode> issuedCodes = new ConcurrentHashMap<>();
	private final Map<String, ResetGrant> resetGrants = new ConcurrentHashMap<>();

	public PasswordRecoveryService(
			UserAccountRepository userAccountRepository,
			ObjectProvider<JavaMailSender> mailSenderProvider,
			PasswordEncoder passwordEncoder,
			@Value("${app.password-recovery.from:}") String fromAddress,
		@Value("${app.password-recovery.email-enabled:false}") boolean emailEnabled
	) {
		this.userAccountRepository = userAccountRepository;
		this.mailSenderProvider = mailSenderProvider;
		this.passwordEncoder = passwordEncoder;
		this.fromAddress = fromAddress;
		this.emailEnabled = emailEnabled;
	}

	public synchronized PasswordRecoveryResponse requestVerificationCode(String rawEmail) {
		JavaMailSender mailSender = mailSenderProvider.getIfAvailable();
		if (!emailEnabled || mailSender == null || fromAddress.isBlank()) {
			throw new EmailDeliveryUnavailableException();
		}

		String email = rawEmail.strip().toLowerCase(Locale.ROOT);
		Instant now = Instant.now();
		nextAllowedSendAt.entrySet().removeIf(entry -> !entry.getValue().isAfter(now));
		issuedCodes.entrySet().removeIf(entry -> !entry.getValue().expiresAt().isAfter(now));
		resetGrants.entrySet().removeIf(entry -> !entry.getValue().expiresAt().isAfter(now));
		Instant nextAllowed = nextAllowedSendAt.get(email);
		if (nextAllowed != null && nextAllowed.isAfter(now)) {
			throw new PasswordRecoveryRateLimitException();
		}

		if (userAccountRepository.existsByEmail(email)) {
			String code = "%06d".formatted(secureRandom.nextInt(1_000_000));
			SimpleMailMessage message = new SimpleMailMessage();
			message.setFrom(fromAddress);
			message.setTo(email);
			message.setSubject("Your LOOP password recovery code");
			message.setText(
					"Your LOOP verification code is %s. It expires in 10 minutes. "
							.formatted(code)
							+ "If you did not request this code, you can ignore this email."
			);
			try {
				mailSender.send(message);
			} catch (MailException exception) {
				throw new EmailDeliveryFailedException();
			}
			issuedCodes.put(
					email,
					new IssuedCode(passwordEncoder.encode(code), now.plusSeconds(CODE_VALIDITY_SECONDS))
			);
			resetGrants.remove(email);
		}

		nextAllowedSendAt.put(email, now.plusSeconds(RESEND_DELAY_SECONDS));
		return new PasswordRecoveryResponse(GENERIC_RESPONSE);
	}

	public synchronized PasswordRecoveryVerificationResponse verifyVerificationCode(
			String rawEmail,
			String code
	) {
		String email = rawEmail.strip().toLowerCase(Locale.ROOT);
		Instant now = Instant.now();
		IssuedCode issuedCode = issuedCodes.get(email);

		if (issuedCode == null || !issuedCode.expiresAt().isAfter(now)) {
			if (issuedCode != null) {
				issuedCodes.remove(email, issuedCode);
			}
			throw new InvalidVerificationCodeException();
		}

		if (issuedCode.failedAttempts() >= MAX_VERIFICATION_ATTEMPTS) {
			issuedCodes.remove(email, issuedCode);
			throw new PasswordRecoveryRateLimitException(
					"Too many incorrect verification attempts. Request a new code."
			);
		}

		if (!passwordEncoder.matches(code, issuedCode.codeHash())) {
			issuedCode.recordFailedAttempt();
			if (issuedCode.failedAttempts() >= MAX_VERIFICATION_ATTEMPTS) {
				issuedCodes.remove(email, issuedCode);
				throw new PasswordRecoveryRateLimitException(
						"Too many incorrect verification attempts. Request a new code."
				);
			}
			throw new InvalidVerificationCodeException();
		}

		issuedCodes.remove(email, issuedCode);
		byte[] tokenBytes = new byte[32];
		secureRandom.nextBytes(tokenBytes);
		String resetToken = Base64.getUrlEncoder().withoutPadding().encodeToString(tokenBytes);
		resetGrants.put(
				email,
				new ResetGrant(
						passwordEncoder.encode(resetToken),
						now.plusSeconds(CODE_VALIDITY_SECONDS)
				)
		);
		return new PasswordRecoveryVerificationResponse(
				"Your email address has been verified.",
				resetToken
		);
	}

	@Transactional
	public synchronized PasswordRecoveryResponse completePasswordReset(
			String rawEmail,
			String resetToken,
			String newPassword
	) {
		String email = rawEmail.strip().toLowerCase(Locale.ROOT);
		Instant now = Instant.now();
		ResetGrant resetGrant = resetGrants.get(email);

		if (resetGrant == null || !resetGrant.expiresAt().isAfter(now)
				|| !passwordEncoder.matches(resetToken, resetGrant.tokenHash())) {
			if (resetGrant != null && !resetGrant.expiresAt().isAfter(now)) {
				resetGrants.remove(email, resetGrant);
			}
			throw new InvalidPasswordResetTokenException();
		}

		if (newPassword.getBytes(StandardCharsets.UTF_8).length > 72) {
			throw new PasswordTooLongException();
		}

		UserAccount account = userAccountRepository.findByEmail(email)
				.orElseThrow(InvalidPasswordResetTokenException::new);
		account.updatePasswordHash(passwordEncoder.encode(newPassword));
		resetGrants.remove(email, resetGrant);
		issuedCodes.remove(email);
		return new PasswordRecoveryResponse("Your password has been updated.");
	}

	private static final class IssuedCode {

		private final String codeHash;
		private final Instant expiresAt;
		private int failedAttempts;

		private IssuedCode(String codeHash, Instant expiresAt) {
			this.codeHash = codeHash;
			this.expiresAt = expiresAt;
		}

		private String codeHash() {
			return codeHash;
		}

		private Instant expiresAt() {
			return expiresAt;
		}

		private int failedAttempts() {
			return failedAttempts;
		}

		private void recordFailedAttempt() {
			failedAttempts++;
		}
	}

	private record ResetGrant(String tokenHash, Instant expiresAt) {
	}
}
