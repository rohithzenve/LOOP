package com.example.Ott.repository;

import com.example.Ott.entity.BannerMovie;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

/** Talks to the banner_movies table. Spring writes the SQL from these methods. */
public interface BannerMovieRepository extends JpaRepository<BannerMovie, Long> {

    /** Search + filter. Pass "" (empty text) for any filter you do not want to use. */
    @Query("""
        SELECT m FROM BannerMovie m
        WHERE LOWER(COALESCE(m.title, ''))    LIKE CONCAT('%', :q, '%')
          AND LOWER(COALESCE(m.genre, ''))    LIKE CONCAT('%', :genre, '%')
          AND LOWER(COALESCE(m.language, '')) LIKE CONCAT('%', :language, '%')
        """)
    List<BannerMovie> search(@Param("q") String q,
                             @Param("genre") String genre,
                             @Param("language") String language,
                             Pageable pageable);

    /** Kids section = kids OR animation OR family genre. */
    @Query("""
        SELECT m FROM BannerMovie m
        WHERE LOWER(COALESCE(m.genre, '')) LIKE '%kids%'
           OR LOWER(COALESCE(m.genre, '')) LIKE '%animation%'
           OR LOWER(COALESCE(m.genre, '')) LIKE '%family%'
        """)
    List<BannerMovie> findKids(Pageable pageable);

    /** For the language filter dropdown. */
    @Query("SELECT DISTINCT m.language FROM BannerMovie m WHERE m.language IS NOT NULL ORDER BY m.language")
    List<String> findDistinctLanguages();

    /** For the genre filter dropdown (raw strings like "Action, Thriller"). */
    @Query("SELECT DISTINCT m.genre FROM BannerMovie m WHERE m.genre IS NOT NULL")
    List<String> findDistinctGenreStrings();
}
