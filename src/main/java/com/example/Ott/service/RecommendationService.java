package com.example.Ott.service;

import com.example.Ott.entity.Movie;
import com.example.Ott.entity.RecentlyViewed;
import com.example.Ott.entity.UserPreference;
import com.example.Ott.entity.Watchlist;
import com.example.Ott.repository.RecentlyViewedRepository;
import com.example.Ott.repository.RecommendationRepository;
import com.example.Ott.repository.UserPreferenceRepository;
import com.example.Ott.repository.WatchlistRepository;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

// Suggests movies from movies_500 to a user.
// Score of a movie = 2 points for each favorite genre it has + 1 point for each favorite language it has.
@Service
public class RecommendationService {

    private static final int MAX_RESULTS = 10;

    private final RecommendationRepository movieRepository;
    private final UserPreferenceRepository preferenceRepository;
    private final WatchlistRepository watchlistRepository;
    private final RecentlyViewedRepository viewedRepository;

    public RecommendationService(RecommendationRepository movieRepository,
                                 UserPreferenceRepository preferenceRepository,
                                 WatchlistRepository watchlistRepository,
                                 RecentlyViewedRepository viewedRepository) {
        this.movieRepository = movieRepository;
        this.preferenceRepository = preferenceRepository;
        this.watchlistRepository = watchlistRepository;
        this.viewedRepository = viewedRepository;
    }

    public List<Movie> recommend(Long userId) {
        // 1. movies the user already saved or viewed are not suggested again
        Set<Long> skipIds = new HashSet<>();
        for (Watchlist row : watchlistRepository.findByUserIdOrderByAddedAtDesc(userId)) {
            skipIds.add(row.getMovieId());
        }
        for (RecentlyViewed row : viewedRepository.findTop10ByUserIdOrderByViewedAtDesc(userId)) {
            skipIds.add(row.getMovieId());
        }

        // 2. all movies, newest release year first
        List<Movie> allMovies = movieRepository.findAllMovies();

        // 3. the user's preferences (may not exist)
        Optional<UserPreference> preference = preferenceRepository.findByUserId(userId);

        List<Movie> result = new ArrayList<>();

        if (preference.isPresent()) {
            List<String> genres = splitWords(preference.get().getFavoriteGenres());
            List<String> languages = splitWords(preference.get().getFavoriteLanguages());

            // 4. give every movie a score
            Map<Integer, Integer> scores = new HashMap<>();
            for (Movie movie : allMovies) {
                if (!skipIds.contains(Long.valueOf(movie.getId()))) {
                    scores.put(movie.getId(), score(movie, genres, languages));
                }
            }

            // 5. keep movies with a score above 0, best score first
            //    (the list is already sorted by year, and sorting keeps that order for equal scores)
            for (Movie movie : allMovies) {
                if (scores.containsKey(movie.getId()) && scores.get(movie.getId()) > 0) {
                    result.add(movie);
                }
            }
            result.sort((a, b) -> scores.get(b.getId()) - scores.get(a.getId()));
        }

        // 6. no preferences, or nothing matched: suggest the newest movies
        if (result.isEmpty()) {
            for (Movie movie : allMovies) {
                if (!skipIds.contains(Long.valueOf(movie.getId()))) {
                    result.add(movie);
                }
            }
        }

        // 7. return at most 10
        if (result.size() > MAX_RESULTS) {
            return new ArrayList<>(result.subList(0, MAX_RESULTS));
        }
        return result;
    }

    // 2 points for each favorite genre found in the movie, 1 point for each favorite language found
    private int score(Movie movie, List<String> genres, List<String> languages) {
        int points = 0;
        String movieGenres = movie.getGenres() == null ? "" : movie.getGenres().toLowerCase();
        String movieLanguage = movie.getLanguage() == null ? "" : movie.getLanguage().toLowerCase();

        for (String genre : genres) {
            if (movieGenres.contains(genre)) {
                points += 2;
            }
        }
        for (String language : languages) {
            if (movieLanguage.contains(language)) {
                points += 1;
            }
        }
        return points;
    }

    // "Action, Thriller" -> ["action", "thriller"]
    private List<String> splitWords(String text) {
        List<String> words = new ArrayList<>();
        if (text == null) {
            return words;
        }
        for (String word : text.split(",")) {
            String cleaned = word.trim().toLowerCase();
            if (!cleaned.isEmpty()) {
                words.add(cleaned);
            }
        }
        return words;
    }
}
