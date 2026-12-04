package com.example.Ott.repository;

import com.example.Ott.entity.Movie;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;

import java.util.List;

// Reads all movies of movies_500 (500 rows) for the recommendation scoring.
// It uses the existing Movie entity and does not change it.
public interface RecommendationRepository extends Repository<Movie, Integer> {

    // newest release year first; same year -> smaller id first
    @Query("SELECT m FROM Movie m ORDER BY m.year DESC, m.id ASC")
    List<Movie> findAllMovies();
}
