package com.example.Ott;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.UUID;

import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest(properties = "app.password-recovery.email-enabled=false")
@AutoConfigureMockMvc
class RegistrationApiTests {

	@Autowired
	private MockMvc mockMvc;

	@Test
	void registersUserAndReturnsCreatedResponseWithoutPassword() throws Exception {
		String email = UUID.randomUUID() + "@example.com";
		String request = """
				{
				  "fullName": "Test User",
				  "email": "%s",
				  "password": "correct-horse-battery"
				}
				""".formatted(email);

		mockMvc.perform(post("/auth/register")
						.contentType(MediaType.APPLICATION_JSON)
						.content(request))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.email").value(email))
				.andExpect(jsonPath("$.message").value("Your account was created successfully."))
				.andExpect(jsonPath("$.password").doesNotExist());
	}

	@Test
	void returnsConflictForDuplicateEmailAndBadRequestForInvalidDetails() throws Exception {
		String email = UUID.randomUUID() + "@example.com";
		String validRequest = """
				{
				  "fullName": "Test User",
				  "email": "%s",
				  "password": "correct-horse-battery"
				}
				""".formatted(email);

		mockMvc.perform(post("/auth/register")
						.contentType(MediaType.APPLICATION_JSON)
						.content(validRequest))
				.andExpect(status().isCreated());

		mockMvc.perform(post("/auth/register")
						.contentType(MediaType.APPLICATION_JSON)
						.content(validRequest))
				.andExpect(status().isConflict())
				.andExpect(jsonPath("$.message").value("An account with this email address already exists."));

		mockMvc.perform(post("/auth/register")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "fullName": "",
								  "email": "not-an-email",
								  "password": "short"
								}
								"""))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.errors").isNotEmpty());
	}

	@Test
	void logsInWithRegisteredCredentialsAndRejectsAnIncorrectPassword() throws Exception {
		String email = UUID.randomUUID() + "@example.com";
		String registerRequest = """
				{
				  "fullName": "Test User",
				  "email": "%s",
				  "password": "correct-horse-battery"
				}
				""".formatted(email);
		String loginRequest = """
				{
				  "email": "%s",
				  "password": "correct-horse-battery"
				}
				""".formatted(email);

		mockMvc.perform(post("/auth/register")
						.contentType(MediaType.APPLICATION_JSON)
						.content(registerRequest))
				.andExpect(status().isCreated());

		mockMvc.perform(post("/auth/login")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "email": "%s",
								  "password": "incorrect-password"
								}
								""".formatted(email)))
				.andExpect(status().isUnauthorized())
				.andExpect(jsonPath("$.message").value("Email or password is incorrect."));

		MvcResult loginResult = mockMvc.perform(post("/auth/login")
						.contentType(MediaType.APPLICATION_JSON)
						.content(loginRequest))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.accessToken").isNotEmpty())
				.andExpect(jsonPath("$.tokenType").value("Bearer"))
				.andExpect(jsonPath("$.expiresIn").value(3600))
				.andExpect(jsonPath("$.user.email").value(email))
				.andReturn();

		String accessToken = JsonPath.read(
				loginResult.getResponse().getContentAsString(),
				"$.accessToken"
		);
		mockMvc.perform(get("/auth/protected-resource")
						.header(HttpHeaders.AUTHORIZATION, "Bearer " + accessToken))
				.andExpect(status().isNotFound());
		mockMvc.perform(get("/auth/protected-resource"))
				.andExpect(status().isUnauthorized());
	}

	@Test
	void passwordRecoveryRequiresEmailDeliveryConfiguration() throws Exception {
		mockMvc.perform(post("/auth/password-reset/request")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "email": "person@example.com"
								}
								"""))
				.andExpect(status().isServiceUnavailable())
				.andExpect(jsonPath("$.message").value(
						"Password recovery email delivery is not configured. Please contact support."
				));
	}

	@Test
	void passwordRecoveryVerificationRejectsInvalidCodes() throws Exception {
		mockMvc.perform(post("/auth/password-reset/verify")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "email": "person@example.com",
								  "code": "123456"
								}
								"""))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.message").value(
						"The verification code is invalid or expired. Request a new code and try again."
				));
	}
}
