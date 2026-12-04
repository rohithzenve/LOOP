package com.example.Ott.controller;

import com.example.Ott.entity.Movie;
import com.example.Ott.service.RecommendationService;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

// URLs start with /api/recommendations
@RestController
@RequestMapping("/api/recommendations")
@CrossOrigin(origins = "*")
public class RecommendationController {

    private final RecommendationService service;

    public RecommendationController(RecommendationService service) {
        this.service = service;
    }

    // GET /api/recommendations/1  -> up to 10 movies suggested for user 1
    @GetMapping("/{userId}")
    public List<Movie> recommend(@PathVariable Long userId) {
        return service.recommend(userId);
    }
}
