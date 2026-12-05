package com.example.Ott.auth;

import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class RegistrationExceptionHandler {

	@ExceptionHandler(InvalidCredentialsException.class)
	public ResponseEntity<ApiError> handleInvalidCredentials(InvalidCredentialsException exception) {
		return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
				.body(new ApiError(exception.getMessage(), Map.of()));
	}

	@ExceptionHandler(EmailDeliveryUnavailableException.class)
	public ResponseEntity<ApiError> handleEmailDeliveryUnavailable(
			EmailDeliveryUnavailableException exception
	) {
		return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
				.body(new ApiError(exception.getMessage(), Map.of()));
	}

	@ExceptionHandler(EmailDeliveryFailedException.class)
	public ResponseEntity<ApiError> handleEmailDeliveryFailed(EmailDeliveryFailedException exception) {
		return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
				.body(new ApiError(exception.getMessage(), Map.of()));
	}

	@ExceptionHandler(PasswordRecoveryRateLimitException.class)
	public ResponseEntity<ApiError> handlePasswordRecoveryRateLimit(
			PasswordRecoveryRateLimitException exception
	) {
		return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS)
				.body(new ApiError(exception.getMessage(), Map.of()));
	}

	@ExceptionHandler(InvalidVerificationCodeException.class)
	public ResponseEntity<ApiError> handleInvalidVerificationCode(
			InvalidVerificationCodeException exception
	) {
		return ResponseEntity.badRequest()
				.body(new ApiError(exception.getMessage(), Map.of()));
	}

	@ExceptionHandler(InvalidPasswordResetTokenException.class)
	public ResponseEntity<ApiError> handleInvalidPasswordResetToken(
			InvalidPasswordResetTokenException exception
	) {
		return ResponseEntity.badRequest()
				.body(new ApiError(exception.getMessage(), Map.of()));
	}

	@ExceptionHandler(EmailAlreadyRegisteredException.class)
	public ResponseEntity<ApiError> handleDuplicateEmail(EmailAlreadyRegisteredException exception) {
		return ResponseEntity.status(HttpStatus.CONFLICT)
				.body(new ApiError(exception.getMessage(), Map.of()));
	}

	@ExceptionHandler(PasswordTooLongException.class)
	public ResponseEntity<ApiError> handlePasswordTooLong(PasswordTooLongException exception) {
		return ResponseEntity.badRequest()
				.body(new ApiError(exception.getMessage(), Map.of("password", exception.getMessage())));
	}

	@ExceptionHandler(DataIntegrityViolationException.class)
	public ResponseEntity<ApiError> handleConcurrentDuplicateEmail(
			DataIntegrityViolationException exception
	) {
		return ResponseEntity.status(HttpStatus.CONFLICT)
				.body(new ApiError("An account with this email address already exists.", Map.of()));
	}

	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<ApiError> handleInvalidRequest(MethodArgumentNotValidException exception) {
		Map<String, String> fieldErrors = exception.getBindingResult().getFieldErrors().stream()
				.collect(Collectors.toMap(
						FieldError::getField,
						FieldError::getDefaultMessage,
						(first, ignored) -> first
				));

		return ResponseEntity.badRequest()
				.body(new ApiError("Please correct the highlighted fields.", fieldErrors));
	}

	public record ApiError(String message, Map<String, String> errors) {
	}
}
