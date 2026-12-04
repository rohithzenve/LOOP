package com.example.Ott.service;

import com.example.Ott.entity.RecentlyViewed;
import com.example.Ott.repository.RecentlyViewedRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

@Service
public class RecentlyViewedService {

    private final RecentlyViewedRepository repository;

    public RecentlyViewedService(RecentlyViewedRepository repository) {
        this.repository = repository;
    }

    // Called when a user opens a movie.
    @Transactional   // the insert query must run inside a transaction
    public void record(Long userId, Long movieId) {
        // 1. if the user viewed this movie before, only update the time
        Optional<RecentlyViewed> existing = repository.findByUserIdAndMovieId(userId, movieId);
        if (existing.isPresent()) {
            RecentlyViewed row = existing.get();
            row.markViewedNow();
            repository.save(row);
            return;
        }
        // 2. otherwise copy the full movie from movies_500 into this table
        int copied = repository.copyMovieToRecentlyViewed(userId, movieId);
        // 3. 0 rows copied means movies_500 has no movie with this id
        if (copied == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Movie not found: " + movieId);
        }
    }

    // The user's last 10 viewed movies, newest first (full data is already stored).
    public List<RecentlyViewed> getRecent(Long userId) {
        return repository.findTop10ByUserIdOrderByViewedAtDesc(userId);
    }

    // Clear the user's whole history.
    @Transactional
    public void clear(Long userId) {
        repository.deleteByUserId(userId);
    }
}
