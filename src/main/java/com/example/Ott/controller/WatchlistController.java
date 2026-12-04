package com.example.Ott.controller;

import com.example.Ott.entity.BannerMovie;
import com.example.Ott.service.WatchlistService;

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

// URLs start with /api/watchlist
@RestController
@RequestMapping("/api/watchlist")
@CrossOrigin(origins = "*")
public class WatchlistController {

    private final WatchlistService service;

    public WatchlistController(WatchlistService service) {
        this.service = service;
    }

    // POST /api/watchlist/1/5  -> user 1 adds movie 5
    @PostMapping("/{userId}/{movieId}")
    @ResponseStatus(HttpStatus.CREATED)
    public String add(@PathVariable Long userId, @PathVariable Long movieId) {
        service.add(userId, movieId);
        return "Added to watchlist";
    }

    // DELETE /api/watchlist/1/5  -> user 1 removes movie 5
    @DeleteMapping("/{userId}/{movieId}")
    public String remove(@PathVariable Long userId, @PathVariable Long movieId) {
        service.remove(userId, movieId);
        return "Removed from watchlist";
    }

    // GET /api/watchlist/1  -> all movies in user 1's watchlist
    @GetMapping("/{userId}")
    public List<BannerMovie> list(@PathVariable Long userId) {
        return service.getWatchlist(userId);
    }

    // GET /api/watchlist/1/5/exists  -> true or false
    @GetMapping("/{userId}/{movieId}/exists")
    public boolean exists(@PathVariable Long userId, @PathVariable Long movieId) {
        return service.contains(userId, movieId);
    }
}
