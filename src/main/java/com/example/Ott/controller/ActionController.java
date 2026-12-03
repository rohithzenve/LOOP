package com.example.Ott.controller;

import com.example.Ott.entity.Movie;
import com.example.Ott.service.MovieService;

import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/movies/action")
@CrossOrigin(origins = "*")
public class ActionController {

    private final MovieService movieService;

    public ActionController(MovieService movieService) {
        this.movieService = movieService;
    }

    @GetMapping
    public List<Movie> getActionMovies() {
        return movieService.getActionMovies();
    }
}