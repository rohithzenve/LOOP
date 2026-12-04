
package com.example.Ott.repository;

import com.example.Ott.entity.Movie;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;
import java.util.List;

public interface MovieRepository extends Repository<Movie, Integer> {

    // INSERT MOVIE INTO MYSQL
    <S extends Movie> S save(S movie);

    // HOME PAGE - Latest 20 Movies
    List<Movie> findTop20ByOrderByCrawledAtDesc();

    // VIEW MORE - Latest 300 Movies
    List<Movie> findTop300ByOrderByCrawledAtDesc();

    // HORROR MOVIES
    @Query("""
        SELECT m FROM Movie m
        WHERE LOWER(m.genres) LIKE '%horror%'
        ORDER BY m.crawledAt DESC
    """)
    List<Movie> findHorrorMovies(Pageable pageable);

    // COMEDY MOVIES
    @Query("""
        SELECT m FROM Movie m
        WHERE LOWER(m.genres) LIKE '%comedy%'
        ORDER BY m.crawledAt DESC
    """)
    List<Movie> findComedyMovies(Pageable pageable);

    // ACTION MOVIES
    @Query("""
        SELECT m FROM Movie m
        WHERE LOWER(m.genres) LIKE '%action%'
        ORDER BY m.crawledAt DESC
    """)
    List<Movie> findActionMovies(Pageable pageable);

    // ROMANCE MOVIES
    @Query("""
        SELECT m FROM Movie m
        WHERE LOWER(m.genres) LIKE '%romance%'
        ORDER BY m.crawledAt DESC
    """)
    List<Movie> findRomanceMovies(Pageable pageable);

    // KIDS MOVIES
    @Query("""
        SELECT m FROM Movie m
        WHERE LOWER(m.genres) LIKE '%kids%'
           OR LOWER(m.genres) LIKE '%animation%'
           OR LOWER(m.genres) LIKE '%family%'
        ORDER BY m.crawledAt DESC
    """)
    List<Movie> findKidsMovies(Pageable pageable);
}
