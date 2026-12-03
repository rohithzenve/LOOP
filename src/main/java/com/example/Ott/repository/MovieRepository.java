package com.example.Ott.repository;

import com.example.Ott.entity.Movie;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface MovieRepository
        extends Repository<Movie, Long> {

    // HOME PAGE - Latest 20 Movies
    List<Movie> findTop20ByOrderByCreatedAtDesc();

    // VIEW MORE - Latest 300 Movies
    List<Movie> findTop300ByOrderByCreatedAtDesc();

    // HORROR MOVIES
    @Query("""
        SELECT m FROM Movie m
        WHERE LOWER(m.genres) LIKE '%horror%'
        ORDER BY m.createdAt DESC
    """)
    List<Movie> findHorrorMovies(Pageable pageable);

    // COMEDY MOVIES
    @Query("""
        SELECT m FROM Movie m
        WHERE LOWER(m.genres) LIKE '%comedy%'
        ORDER BY m.createdAt DESC
    """)
    List<Movie> findComedyMovies(Pageable pageable);

    // ACTION MOVIES
    @Query("""
        SELECT m FROM Movie m
        WHERE LOWER(m.genres) LIKE '%action%'
        ORDER BY m.createdAt DESC
    """)
    List<Movie> findActionMovies(Pageable pageable);

    // ROMANCE MOVIES
    @Query("""
        SELECT m FROM Movie m
        WHERE LOWER(m.genres) LIKE '%romance%'
        ORDER BY m.createdAt DESC
    """)
    List<Movie> findRomanceMovies(Pageable pageable);

    // KIDS MOVIES
    @Query("""
        SELECT m FROM Movie m
        WHERE LOWER(m.genres) LIKE '%kids%'
           OR LOWER(m.genres) LIKE '%Animation%'
           OR LOWER(m.genres) LIKE '%family%'
        ORDER BY m.createdAt DESC
    """)
    List<Movie> findKidsMovies(Pageable pageable);
}