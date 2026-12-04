package com.example.Ott.repository;

import com.example.Ott.entity.RecentlyViewed;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface RecentlyViewedRepository extends JpaRepository<RecentlyViewed, Long> {

    // the row for this user and movie, if it exists
    Optional<RecentlyViewed> findByUserIdAndMovieId(Long userId, Long movieId);

    // the 10 latest rows of one user, newest first
    List<RecentlyViewed> findTop10ByUserIdOrderByViewedAtDesc(Long userId);

    // delete all rows of one user; returns how many were deleted
    long deleteByUserId(Long userId);

    // Copies the full movie from movies_500 into the recently_viewed table.
    // Returns 1 if the movie exists and was copied, 0 if there is no such movie.
    @Modifying
    @Query(value = """
            INSERT INTO recently_viewed
                (user_id, movie_id, content_type, title, description, year, genres, language,
                 age_rating, `cast`, director, duration, thumbnail_url, banner_url, crawled_at, viewed_at)
            SELECT :userId, m.id, m.content_type, m.title, m.description, m.year, m.genres, m.language,
                   m.age_rating, m.`cast`, m.director, m.duration, m.thumbnail_url, m.banner_url, m.crawled_at,
                   NOW()
            FROM movies_500 m
            WHERE m.id = :movieId
            """, nativeQuery = true)
    int copyMovieToRecentlyViewed(@Param("userId") Long userId, @Param("movieId") Long movieId);
}
