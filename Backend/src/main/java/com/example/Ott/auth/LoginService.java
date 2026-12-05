package com.example.Ott.auth;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Locale;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class LoginService {

	private static final long TOKEN_LIFETIME_SECONDS = 3600;

	private final UserAccountRepository userAccountRepository;
	private final PasswordEncoder passwordEncoder;
	private final JwtEncoder jwtEncoder;

	public LoginService(
			UserAccountRepository userAccountRepository,
			PasswordEncoder passwordEncoder,
			JwtEncoder jwtEncoder
	) {
		this.userAccountRepository = userAccountRepository;
		this.passwordEncoder = passwordEncoder;
		this.jwtEncoder = jwtEncoder;
	}

	@Transactional(readOnly = true)
	public LoginResponse login(LoginRequest request) {
		String email = request.email().strip().toLowerCase(Locale.ROOT);
		UserAccount account = userAccountRepository.findByEmail(email)
				.orElseThrow(InvalidCredentialsException::new);

		if (!passwordEncoder.matches(request.password(), account.getPasswordHash())) {
			throw new InvalidCredentialsException();
		}

		Instant issuedAt = Instant.now();
		JwtClaimsSet claims = JwtClaimsSet.builder()
				.issuer("loop-api")
				.issuedAt(issuedAt)
				.expiresAt(issuedAt.plus(TOKEN_LIFETIME_SECONDS, ChronoUnit.SECONDS))
				.subject(account.getEmail())
				.claim("userId", account.getId())
				.claim("fullName", account.getFullName())
				.build();
		String accessToken = jwtEncoder.encode(JwtEncoderParameters.from(
				JwsHeader.with(MacAlgorithm.HS256).build(),
				claims
		)).getTokenValue();

		return new LoginResponse(
				accessToken,
				"Bearer",
				TOKEN_LIFETIME_SECONDS,
				new LoginResponse.UserInfo(
						account.getId(),
						account.getFullName(),
						account.getEmail()
				)
		);
	}
}
