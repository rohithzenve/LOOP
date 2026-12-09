package com.example.Ott.controller;

import com.example.Ott.entity.Movie;
import com.example.Ott.service.MovieService;

import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/movies/horror")
@CrossOrigin(origins = "*")
public class HorrorController {

    private final MovieService movieService;

    public HorrorController(MovieService movieService) {
        this.movieService = movieService;
    }

    @GetMapping
    public List<Movie> getHorrorMovies() {
        return movieService.getHorrorMovies();
    }
}