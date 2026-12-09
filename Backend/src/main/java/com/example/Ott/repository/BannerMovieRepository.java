package com.example.Ott.repository;

import com.example.Ott.entity.BannerMovie;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;


public interface BannerMovieRepository extends JpaRepository<BannerMovie, Long> {

    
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

    
    @Query("""
        SELECT m FROM BannerMovie m
        WHERE LOWER(COALESCE(m.genre, '')) LIKE '%kids%'
           OR LOWER(COALESCE(m.genre, '')) LIKE '%animation%'
           OR LOWER(COALESCE(m.genre, '')) LIKE '%family%'
        """)
    List<BannerMovie> findKids(Pageable pageable);

   
    @Query("SELECT DISTINCT m.language FROM BannerMovie m WHERE m.language IS NOT NULL ORDER BY m.language")
    List<String> findDistinctLanguages();

   
    @Query("SELECT DISTINCT m.genre FROM BannerMovie m WHERE m.genre IS NOT NULL")
    List<String> findDistinctGenreStrings();
}
