package com.example.Ott.repository;
import com.example.Ott.entity.Movie;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;
import java.util.List;

public interface RecommendationRepository extends Repository<Movie, Integer> {

    @Query("SELECT m FROM Movie m ORDER BY m.year DESC, m.id ASC")
    List<Movie> findAllMovies();
}
