package com.example.Ott.service;



import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class OtpMailService {

    private static final Logger log = LoggerFactory.getLogger(OtpMailService.class);

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:}")
    private String from;

    public OtpMailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Async
    public void send(String to, String name, String otp, int minutes) {
        SimpleMailMessage m = new SimpleMailMessage();
        if (!from.isBlank()) m.setFrom(from);
        m.setTo(to);
        m.setSubject("Password Reset OTP");
        m.setText("Hello " + name + ",\n\nYour OTP is: " + otp +
                  "\n\nValid for " + minutes + " minutes. Do not share it.");
        try {
            mailSender.send(m);
        } catch (MailException e) {
            log.error("OTP mail failed for {}", to, e);
        }
    }
}