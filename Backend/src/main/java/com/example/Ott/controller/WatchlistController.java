package com.example.Ott.controller;
import com.example.Ott.entity.Watchlist;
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

@RestController
@RequestMapping("/api/watchlist")
@CrossOrigin(origins = "*")
public class WatchlistController {

    private final WatchlistService service;

    public WatchlistController(WatchlistService service) {
        this.service = service;
    }

    @PostMapping("/{userId}/{movieId}")
    @ResponseStatus(HttpStatus.CREATED)
    public String add(@PathVariable Long userId, @PathVariable Long movieId) {
        service.add(userId, movieId);
        return "Added to watchlist";
    }

   
    @DeleteMapping("/{userId}/{movieId}")
    public String remove(@PathVariable Long userId, @PathVariable Long movieId) {
        service.remove(userId, movieId);
        return "Removed from watchlist";
    }

    @GetMapping("/{userId}")
    public List<Watchlist> list(@PathVariable Long userId) {
        return service.getWatchlist(userId);
    }

    @GetMapping("/{userId}/{movieId}/exists")
    public boolean exists(@PathVariable Long userId, @PathVariable Long movieId) {
        return service.contains(userId, movieId);
    }
}
