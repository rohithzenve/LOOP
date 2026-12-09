package com.example.Ott.controller;

import com.example.Ott.entity.Movie;
import com.example.Ott.service.MovieService;

import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/movies/romance")
@CrossOrigin(origins = "*")
public class RomanceController {

    private final MovieService movieService;

    public RomanceController(MovieService movieService) {
        this.movieService = movieService;
    }

    @GetMapping
    public List<Movie> getRomanceMovies() {
        return movieService.getRomanceMovies();
    }
}