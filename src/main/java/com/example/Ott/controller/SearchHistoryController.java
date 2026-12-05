package com.example.Ott.controller;
import com.example.Ott.dto.TrendingSearch;
import com.example.Ott.service.SearchHistoryService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
@RequestMapping("/api/search")
@CrossOrigin(origins = "*")
public class SearchHistoryController {

    private final SearchHistoryService service;

    public SearchHistoryController(SearchHistoryService service) {
        this.service = service;
    }

    @PostMapping("/history/{userId}")
    @ResponseStatus(HttpStatus.CREATED)
    public String record(@PathVariable Long userId, @RequestParam String q) {
        service.record(userId, q);
        return "Search saved";
    }

    @GetMapping("/history/{userId}")
    public List<String> recent(@PathVariable Long userId) {
        return service.recent(userId);
    }

    @DeleteMapping("/history/{userId}")
    public String clear(@PathVariable Long userId) {
        service.clear(userId);
        return "Search history cleared";
    }

    @GetMapping("/trending")
    public List<TrendingSearch> trending() {
        return service.trending();
    }
}
