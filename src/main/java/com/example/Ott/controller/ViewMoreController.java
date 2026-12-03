package com.example.Ott.controller;

import com.example.Ott.entity.Movie;
import com.example.Ott.service.MovieService;

import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/movies")
@CrossOrigin(origins = "*")
public class ViewMoreController {

    private final MovieService movieService;

    public ViewMoreController(MovieService movieService) {
        this.movieService = movieService;
    }

    @GetMapping("/view-more")
    public List<Movie> getAllMovies() {
        return movieService.getAllMovies();
    }
}