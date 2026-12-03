package com.example.Ott.controller;

import com.example.Ott.entity.Movie;
import com.example.Ott.service.MovieService;

import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/movies/comedy")
@CrossOrigin(origins = "*")
public class ComedyController {

    private final MovieService movieService;

    public ComedyController(MovieService movieService) {
        this.movieService = movieService;
    }

    @GetMapping
    public List<Movie> getComedyMovies() {
        return movieService.getComedyMovies();
    }
}