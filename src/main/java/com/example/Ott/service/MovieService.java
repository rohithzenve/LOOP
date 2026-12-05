
package com.example.Ott.service;

import com.example.Ott.entity.Movie;
import com.example.Ott.repository.MovieRepository;

import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class MovieService {

    private final MovieRepository movieRepository;

    public MovieService(MovieRepository movieRepository) {
        this.movieRepository = movieRepository;
    }

    // HOME PAGE - Latest 20 Movies
    public List<Movie> getHomeMovies() {
        return movieRepository
                .findTop20ByOrderByCrawledAtDesc();
    }

    // VIEW MORE - Latest 300 Movies
    public List<Movie> getAllMovies() {
        return movieRepository
                .findTop300ByOrderByCrawledAtDesc();
    }

    // HORROR
    public List<Movie> getHorrorMovies() {
        return movieRepository
                .findHorrorMovies(PageRequest.of(0, 300));
    }

    // COMEDY
    public List<Movie> getComedyMovies() {
        return movieRepository
                .findComedyMovies(PageRequest.of(0, 300));
    }

    // ACTION
    public List<Movie> getActionMovies() {
        return movieRepository
                .findActionMovies(PageRequest.of(0, 300));
    }

    // ROMANCE
    public List<Movie> getRomanceMovies() {
        return movieRepository
                .findRomanceMovies(PageRequest.of(0, 300));
    }

    // KIDS
    public List<Movie> getKidsMovies() {
        return movieRepository
                .findKidsMovies(PageRequest.of(0, 300));
    }

    // DYNAMIC CATEGORY FILTER
    public List<Movie> getMoviesByCategory(String category) {

        String selectedCategory = category.trim().toUpperCase();

        List<String> allowedCategories = List.of(
                "ALL",
                "HORROR",
                "COMEDY",
                "ACTION",
                "ROMANCE",
                "KIDS"
        );

        if (!allowedCategories.contains(selectedCategory)) {
            throw new IllegalArgumentException(
                    "Invalid category: " + category
            );
        }

        return movieRepository.findMoviesByCategory(
                selectedCategory,
                PageRequest.of(0, 300)
        );
    }
}
