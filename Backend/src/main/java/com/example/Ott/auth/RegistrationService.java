package com.example.Ott.auth;

import java.nio.charset.StandardCharsets;
import java.util.Locale;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RegistrationService {

	private final UserAccountRepository userAccountRepository;
	private final PasswordEncoder passwordEncoder;

	public RegistrationService(
			UserAccountRepository userAccountRepository,
			PasswordEncoder passwordEncoder
	) {
		this.userAccountRepository = userAccountRepository;
		this.passwordEncoder = passwordEncoder;
	}

	@Transactional
	public RegisterResponse register(RegisterRequest request) {
		if (request.password().getBytes(StandardCharsets.UTF_8).length > 72) {
			throw new PasswordTooLongException();
		}

		String email = request.email().strip().toLowerCase(Locale.ROOT);
		if (userAccountRepository.existsByEmail(email)) {
			throw new EmailAlreadyRegisteredException();
		}

		UserAccount account = new UserAccount(
				request.fullName().strip(),
				email,
				passwordEncoder.encode(request.password())
		);
		UserAccount savedAccount = userAccountRepository.save(account);

		return new RegisterResponse(
				savedAccount.getId(),
				savedAccount.getFullName(),
				savedAccount.getEmail(),
				"Your account was created successfully."
		);
	}
}
