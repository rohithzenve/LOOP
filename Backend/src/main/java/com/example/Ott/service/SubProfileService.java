package com.example.Ott.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.Ott.dto.SubProfileRequest;
import com.example.Ott.dto.SubProfileResponse;
import com.example.Ott.entity.SubProfile;
import com.example.Ott.entity.User;
import com.example.Ott.repository.SubProfileRepository;
import com.example.Ott.repository.UserRepository;

@Service
public class SubProfileService {

    public static final int MAX_PROFILES = 5;

    private final SubProfileRepository profileRepository;
    private final UserRepository userRepository;

    public SubProfileService(SubProfileRepository profileRepository,
                             UserRepository userRepository) {
        this.profileRepository = profileRepository;
        this.userRepository = userRepository;
    }

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
    }

  
    public SubProfile getOwnedProfile(String email, Long profileId) {
        User user = getUser(email);
        return profileRepository.findByIdAndUserId(profileId, user.getId())
                .orElseThrow(() -> new IllegalArgumentException("Profile not found"));
    }

    @Transactional(readOnly = true)
    public List<SubProfileResponse> list(String email) {
        User user = getUser(email);
        return profileRepository.findByUserIdOrderByIdAsc(user.getId())
                .stream()
                .map(SubProfileResponse::from)
                .toList();
    }

    @Transactional
    public SubProfileResponse create(String email, SubProfileRequest req) {
        User user = getUser(email);
        String name = req.name().trim();

        if (profileRepository.countByUserId(user.getId()) >= MAX_PROFILES)
            throw new IllegalArgumentException("Maximum " + MAX_PROFILES + " profiles allowed");

        if (profileRepository.existsByUserIdAndNameIgnoreCase(user.getId(), name))
            throw new IllegalArgumentException("Profile name already exists");

        SubProfile profile = new SubProfile();
        profile.setUser(user);
        profile.setName(name);
        profile.setAvatar(req.avatar());
        profile.setKids(req.kids());
        profile.setDefaultProfile(false);

        return SubProfileResponse.from(profileRepository.save(profile));
    }

    @Transactional
    public SubProfileResponse update(String email, Long id, SubProfileRequest req) {
        User user = getUser(email);
        SubProfile profile = profileRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new IllegalArgumentException("Profile not found"));

        String name = req.name().trim();
        if (profileRepository.existsByUserIdAndNameIgnoreCaseAndIdNot(user.getId(), name, id))
            throw new IllegalArgumentException("Profile name already exists");

        profile.setName(name);
        profile.setAvatar(req.avatar());
      
        profile.setKids(profile.isDefaultProfile() ? false : req.kids());

        return SubProfileResponse.from(profileRepository.save(profile));
    }

    @Transactional
    public String delete(String email, Long id) {
        User user = getUser(email);
        SubProfile profile = profileRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new IllegalArgumentException("Profile not found"));

        if (profile.isDefaultProfile())
            throw new IllegalArgumentException("Default profile cannot be deleted");

        profileRepository.delete(profile);
        return "Profile deleted";
    }

    @Transactional(readOnly = true)
    public SubProfileResponse select(String email, Long id) {
        return SubProfileResponse.from(getOwnedProfile(email, id));
    }


    @Transactional
    public void createDefaultProfile(User user) {
        if (profileRepository.countByUserId(user.getId()) > 0) return;

        SubProfile profile = new SubProfile();
        profile.setUser(user);
        profile.setName(user.getFullName());
        profile.setDefaultProfile(true);
        profile.setKids(false);
        profileRepository.save(profile);
    }
}