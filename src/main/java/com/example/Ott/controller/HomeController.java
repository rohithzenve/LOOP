package com.example.Ott.controller;

import com.example.Ott.entity.Movie;
import com.example.Ott.service.MovieService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/home")
@CrossOrigin(origins = "*")
public class HomeController {

    private final MovieService movieService;

    public HomeController(MovieService movieService) {
        this.movieService = movieService;
    }

    @GetMapping("/movies")
    public List<Movie> getHomeMovies() {
        return movieService.getHomeMovies();
    }
    @GetMapping("/list")
    public List<Movie> getMovies(
            @RequestParam(defaultValue = "ALL") String category) {

        return movieService.getMoviesByCategory(category);
    }
}