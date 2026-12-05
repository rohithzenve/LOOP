package com.example.Ott.repository;
import com.example.Ott.entity.Watchlist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface WatchlistRepository extends JpaRepository<Watchlist, Long> {

    List<Watchlist> findByUserIdOrderByAddedAtDesc(Long userId);

    boolean existsByUserIdAndMovieId(Long userId, Long movieId);

    long deleteByUserIdAndMovieId(Long userId, Long movieId);

    @Modifying
    @Query(value = """
            INSERT INTO watchlist
                (user_id, movie_id, content_type, title, description, year, genres, language,
                 age_rating, `cast`, director, duration, thumbnail_url, banner_url, crawled_at,
                 added_at, updated_at)
            SELECT :userId, m.id, m.content_type, m.title, m.description, m.year, m.genres, m.language,
                   m.age_rating, m.`cast`, m.director, m.duration, m.thumbnail_url, m.banner_url, m.crawled_at,
                   NOW(), NOW()
            FROM movies_500 m
            WHERE m.id = :movieId
            """, nativeQuery = true)
    int copyMovieToWatchlist(@Param("userId") Long userId, @Param("movieId") Long movieId);
}
