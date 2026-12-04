package com.example.Ott.service;

import com.example.Ott.entity.Watchlist;
import com.example.Ott.repository.WatchlistRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class WatchlistService {

    private final WatchlistRepository watchlistRepository;

    public WatchlistService(WatchlistRepository watchlistRepository) {
        this.watchlistRepository = watchlistRepository;
    }

    // Add a movie to the user's watchlist.
    @Transactional   // the insert query must run inside a transaction
    public void add(Long userId, Long movieId) {
        // 1. it must not be added twice
        if (watchlistRepository.existsByUserIdAndMovieId(userId, movieId)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Movie is already in the watchlist");
        }
        // 2. copy the full movie from movies_500 into the watchlist table
        int copied = watchlistRepository.copyMovieToWatchlist(userId, movieId);
        // 3. 0 rows copied means movies_500 has no movie with this id
        if (copied == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Movie not found: " + movieId);
        }
    }

    // Remove a movie from the user's watchlist.
    @Transactional   // a delete query must run inside a transaction
    public void remove(Long userId, Long movieId) {
        long deleted = watchlistRepository.deleteByUserIdAndMovieId(userId, movieId);
        if (deleted == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Movie is not in the watchlist");
        }
    }

    // The movie data is already stored in the watchlist table, so just read the rows.
    public List<Watchlist> getWatchlist(Long userId) {
        return watchlistRepository.findByUserIdOrderByAddedAtDesc(userId);
    }

    // true if the movie is already in the watchlist (used for the heart icon)
    public boolean contains(Long userId, Long movieId) {
        return watchlistRepository.existsByUserIdAndMovieId(userId, movieId);
    }
}
