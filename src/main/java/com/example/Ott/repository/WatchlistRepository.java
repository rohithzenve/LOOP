package com.example.Ott.repository;

import com.example.Ott.entity.Watchlist;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

// Spring creates the SQL from the method names.
public interface WatchlistRepository extends JpaRepository<Watchlist, Long> {

    // all rows of one user, newest first
    List<Watchlist> findByUserIdOrderByAddedAtDesc(Long userId);

    // is this movie already in this user's watchlist?
    boolean existsByUserIdAndMovieId(Long userId, Long movieId);

    // delete one row; returns how many rows were deleted (0 or 1)
    long deleteByUserIdAndMovieId(Long userId, Long movieId);
}
