package com.example.Ott;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.io.InputStream;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import com.jayway.jsonpath.JsonPath;
import jakarta.mail.internet.MimeMessage;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.context.annotation.Primary;
import org.springframework.http.MediaType;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest(properties = {
		"app.password-recovery.email-enabled=true",
		"app.password-recovery.from=no-reply@example.com"
})
@AutoConfigureMockMvc
@Import(PasswordRecoveryApiTests.TestMailConfiguration.class)
class PasswordRecoveryApiTests {

	@Autowired
	private MockMvc mockMvc;

	@Autowired
	private CapturingMailSender mailSender;

	@Test
	void verifiesCodeResetsPasswordAndRejectsReusedAuthorization() throws Exception {
		String email = UUID.randomUUID() + "@example.com";
		mockMvc.perform(post("/auth/register")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "fullName": "Recovery User",
								  "email": "%s",
								  "password": "original-password"
								}
								""".formatted(email)))
				.andExpect(status().isCreated());

		mockMvc.perform(post("/auth/password-reset/request")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "email": "%s"
								}
								""".formatted(email)))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.message").value(
						"If an account with that email exists, a verification code has been sent."
				));

		Matcher codeMatcher = Pattern.compile("code is (\\d{6})")
				.matcher(mailSender.lastMessage().getText());
		assertTrue(codeMatcher.find());
		String code = codeMatcher.group(1);

		MvcResult verification = mockMvc.perform(post("/auth/password-reset/verify")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "email": "%s",
								  "code": "%s"
								}
								""".formatted(email, code)))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.message").value("Your email address has been verified."))
				.andExpect(jsonPath("$.resetToken").isNotEmpty())
				.andReturn();
		String resetToken = JsonPath.read(
				verification.getResponse().getContentAsString(),
				"$.resetToken"
		);

		String resetRequest = """
				{
				  "email": "%s",
				  "resetToken": "%s",
				  "newPassword": "new-password-value"
				}
				""".formatted(email, resetToken);
		mockMvc.perform(post("/auth/password-reset/complete")
						.contentType(MediaType.APPLICATION_JSON)
						.content(resetRequest))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.message").value("Your password has been updated."));

		mockMvc.perform(post("/auth/password-reset/complete")
						.contentType(MediaType.APPLICATION_JSON)
						.content(resetRequest))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.message").value(
						"Password reset authorization is invalid or expired. Verify your email again."
				));

		mockMvc.perform(post("/auth/login")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "email": "%s",
								  "password": "new-password-value"
								}
								""".formatted(email)))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.user.email").value(email));
	}

	@TestConfiguration(proxyBeanMethods = false)
	static class TestMailConfiguration {

		@Bean
		@Primary
		CapturingMailSender testMailSender() {
			return new CapturingMailSender();
		}
	}

	static class CapturingMailSender implements JavaMailSender {

		private SimpleMailMessage lastMessage;

		@Override
		public void send(SimpleMailMessage simpleMessage) {
			lastMessage = simpleMessage;
		}

		@Override
		public void send(SimpleMailMessage... simpleMessages) {
			for (SimpleMailMessage simpleMessage : simpleMessages) {
				send(simpleMessage);
			}
		}

		@Override
		public MimeMessage createMimeMessage() {
			throw new UnsupportedOperationException();
		}

		@Override
		public MimeMessage createMimeMessage(InputStream contentStream) throws MailException {
			throw new UnsupportedOperationException();
		}

		@Override
		public void send(MimeMessage mimeMessage) throws MailException {
			throw new UnsupportedOperationException();
		}

		@Override
		public void send(MimeMessage... mimeMessages) throws MailException {
			throw new UnsupportedOperationException();
		}

		SimpleMailMessage lastMessage() {
			return lastMessage;
		}
	}
}
