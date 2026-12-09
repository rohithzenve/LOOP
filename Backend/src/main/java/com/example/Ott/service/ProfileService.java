package com.example.Ott.service;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;
import java.util.Set;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.example.Ott.dto.ProfileRequest;
import com.example.Ott.entity.ProfileImage;
import com.example.Ott.entity.User;
import com.example.Ott.repository.ProfileImageRepository;
import com.example.Ott.repository.UserRepository;

@Service
public class ProfileService {

    private static final long MAX_SIZE = 2L * 1024 * 1024;
    private static final Set<String> ALLOWED =
            Set.of("image/jpeg", "image/png", "image/webp");

    private final UserRepository userRepository;
    private final ProfileImageRepository imageRepository;

    public ProfileService(UserRepository userRepository,
                          ProfileImageRepository imageRepository) {
        this.userRepository = userRepository;
        this.imageRepository = imageRepository;
    }

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
    }

    public Map<String, Object> getProfile(String email) {
        User user = getUser(email);
        Map<String, Object> map = new HashMap<>();
        map.put("id", user.getId());
        map.put("fullName", user.getFullName());
        map.put("email", user.getEmail());
        map.put("createdAt", user.getCreatedAt());
        map.put("hasProfileImage", imageRepository.existsByUserId(user.getId()));
        return map;
    }

    @Transactional
    public String updateProfile(String email, ProfileRequest request) {
        User user = getUser(email);
        user.setFullName(request.fullName().trim());
        userRepository.save(user);
        return "Profile updated successfully";
    }

    @Transactional
    public String uploadImage(String email, MultipartFile file) throws IOException {
        if (file == null || file.isEmpty())
            throw new IllegalArgumentException("Image file is required");
        if (file.getSize() > MAX_SIZE)
            throw new IllegalArgumentException("Image must be 2MB or smaller");
        String type = file.getContentType();
        if (type == null || !ALLOWED.contains(type))
            throw new IllegalArgumentException("Only JPEG, PNG or WEBP images allowed");

        User user = getUser(email);
        ProfileImage image = imageRepository.findByUserId(user.getId())
                .orElseGet(ProfileImage::new);
        image.setUser(user);
        image.setData(file.getBytes());
        image.setContentType(type);
        imageRepository.save(image);
        return "Profile image uploaded successfully";
    }

    @Transactional(readOnly = true)
    public ProfileImage getImage(String email) {
        User user = getUser(email);
        return imageRepository.findByUserId(user.getId())
                .orElseThrow(() -> new IllegalArgumentException("No profile image"));
    }
}