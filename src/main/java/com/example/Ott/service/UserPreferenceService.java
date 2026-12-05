package com.example.Ott.service;
import com.example.Ott.dto.PreferenceRequest;
import com.example.Ott.entity.UserPreference;
import com.example.Ott.repository.UserPreferenceRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.Optional;

@Service
public class UserPreferenceService {

    private final UserPreferenceRepository repository;

    public UserPreferenceService(UserPreferenceRepository repository) {
        this.repository = repository;
    }

    public UserPreference save(Long userId, PreferenceRequest request) {
        String genres = clean(request.favoriteGenres());
        String languages = clean(request.favoriteLanguages());

        if (genres.isEmpty() && languages.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Send at least one favorite genre or language");
        }

        Optional<UserPreference> existing = repository.findByUserId(userId);
        if (existing.isPresent()) {
            UserPreference preference = existing.get();
            preference.update(genres, languages);
            return repository.save(preference);
        }
        return repository.save(new UserPreference(userId, genres, languages));
    }

    public UserPreference get(Long userId) {
        return repository.findByUserId(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                        "No preferences saved for user " + userId));
    }

    private String clean(String text) {
        return text == null ? "" : text.trim();
    }
}
