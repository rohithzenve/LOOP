package com.example.Ott.repository;
import com.example.Ott.entity.Movie;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface SearchRepository extends Repository<Movie, Integer> {

    
    Optional<Movie> findById(Integer id);


    @Query("SELECT m FROM Movie m")
    List<Movie> findAllMovies();

    @Query("SELECT m FROM Movie m ORDER BY m.crawledAt DESC, m.id DESC")
    List<Movie> findLatestAdded(Pageable pageable);

    @Query("SELECT m FROM Movie m ORDER BY m.year DESC, m.id DESC")
    List<Movie> findLatestByYear(Pageable pageable);


    @Query("""
        SELECT m FROM Movie m
        WHERE LOWER(COALESCE(m.title, '')) LIKE CONCAT(:prefix, '%')
        """)
    Page<Movie> findByTitleStart(@Param("prefix") String prefix, Pageable pageable);


    @Query("SELECT DISTINCT m.genres FROM Movie m WHERE m.genres IS NOT NULL")
    List<String> findDistinctGenres();

    @Query("SELECT DISTINCT m.language FROM Movie m WHERE m.language IS NOT NULL")
    List<String> findDistinctLanguages();

    @Query("SELECT DISTINCT m.contentType FROM Movie m WHERE m.contentType IS NOT NULL ORDER BY m.contentType")
    List<String> findDistinctContentTypes();
}
