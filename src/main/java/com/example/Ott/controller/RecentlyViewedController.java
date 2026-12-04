package com.example.Ott.controller;

import com.example.Ott.entity.RecentlyViewed;
import com.example.Ott.service.RecentlyViewedService;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

// URLs start with /api/recently-viewed
@RestController
@RequestMapping("/api/recently-viewed")
@CrossOrigin(origins = "*")
public class RecentlyViewedController {

    private final RecentlyViewedService service;

    public RecentlyViewedController(RecentlyViewedService service) {
        this.service = service;
    }

    // POST /api/recently-viewed/1/5  -> user 1 opened movie 5
    @PostMapping("/{userId}/{movieId}")
    @ResponseStatus(HttpStatus.CREATED)
    public String record(@PathVariable Long userId, @PathVariable Long movieId) {
        service.record(userId, movieId);
        return "Saved to recently viewed";
    }

    // GET /api/recently-viewed/1  -> last 10 movies of user 1
    @GetMapping("/{userId}")
    public List<RecentlyViewed> recent(@PathVariable Long userId) {
        return service.getRecent(userId);
    }

    // DELETE /api/recently-viewed/1  -> clear the history of user 1
    @DeleteMapping("/{userId}")
    public String clear(@PathVariable Long userId) {
        service.clear(userId);
        return "History cleared";
    }
}
