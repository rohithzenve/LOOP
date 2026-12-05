package com.example.Ott.auth;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {

	private final RegistrationService registrationService;
	private final LoginService loginService;
	private final PasswordRecoveryService passwordRecoveryService;

	public AuthController(
			RegistrationService registrationService,
			LoginService loginService,
			PasswordRecoveryService passwordRecoveryService
	) {
		this.registrationService = registrationService;
		this.loginService = loginService;
		this.passwordRecoveryService = passwordRecoveryService;
	}

	@PostMapping("/register")
	@ResponseStatus(HttpStatus.CREATED)
	public RegisterResponse register(@Valid @RequestBody RegisterRequest request) {
		return registrationService.register(request);
	}

	@PostMapping("/login")
	public LoginResponse login(@Valid @RequestBody LoginRequest request) {
		return loginService.login(request);
	}

	@PostMapping("/password-reset/request")
	public PasswordRecoveryResponse requestPasswordResetCode(
			@Valid @RequestBody PasswordRecoveryRequest request
	) {
		return passwordRecoveryService.requestVerificationCode(request.email());
	}

	@PostMapping("/password-reset/verify")
	public PasswordRecoveryVerificationResponse verifyPasswordResetCode(
			@Valid @RequestBody PasswordRecoveryVerificationRequest request
	) {
		return passwordRecoveryService.verifyVerificationCode(request.email(), request.code());
	}

	@PostMapping("/password-reset/complete")
	public PasswordRecoveryResponse completePasswordReset(
			@Valid @RequestBody PasswordResetCompletionRequest request
	) {
		return passwordRecoveryService.completePasswordReset(
				request.email(),
				request.resetToken(),
				request.newPassword()
		);
	}
}
