package com.example.Ott;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import com.example.Ott.auth.EmailAlreadyRegisteredException;
import com.example.Ott.auth.PasswordTooLongException;
import com.example.Ott.auth.RegisterRequest;
import com.example.Ott.auth.RegisterResponse;
import com.example.Ott.auth.RegistrationService;
import com.example.Ott.auth.UserAccount;
import com.example.Ott.auth.UserAccountRepository;

@SpringBootTest
@Transactional
class OttApplicationTests {

	@Autowired
	private RegistrationService registrationService;

	@Autowired
	private UserAccountRepository userAccountRepository;

	@Autowired
	private PasswordEncoder passwordEncoder;

	@Test
	void contextLoads() {
	}

	@Test
	void createsAccountWithNormalizedEmailAndEncodedPassword() {
		RegisterResponse response = registrationService.register(
				new RegisterRequest("Ada Lovelace", " Ada@Example.com ", "correct-horse-battery")
		);
		UserAccount savedAccount = userAccountRepository.findById(response.id()).orElseThrow();

		assertEquals("ada@example.com", savedAccount.getEmail());
		assertEquals("Ada Lovelace", savedAccount.getFullName());
		assertNotEquals("correct-horse-battery", savedAccount.getPasswordHash());
		assertTrue(passwordEncoder.matches("correct-horse-battery", savedAccount.getPasswordHash()));
		assertEquals("Your account was created successfully.", response.message());
	}

	@Test
	void rejectsDuplicateEmailWithoutCreatingAnotherAccount() {
		registrationService.register(
				new RegisterRequest("Ada Lovelace", "ada@example.com", "correct-horse-battery")
		);

		assertThrows(
				EmailAlreadyRegisteredException.class,
				() -> registrationService.register(
						new RegisterRequest("Another User", "ADA@EXAMPLE.COM", "another-secure-password")
				)
		);
		assertEquals(1, userAccountRepository.count());
	}

	@Test
	void rejectsPasswordsThatExceedBcryptUtf8Limit() {
		assertThrows(
				PasswordTooLongException.class,
				() -> registrationService.register(
						new RegisterRequest("Ada Lovelace", "ada@example.com", "é".repeat(37))
				)
		);
		assertEquals(0, userAccountRepository.count());
	}
}
