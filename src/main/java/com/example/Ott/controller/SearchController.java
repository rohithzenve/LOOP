package com.example.Ott.controller;
import com.example.Ott.dto.FuzzyResult;
import com.example.Ott.dto.SearchFilters;
import com.example.Ott.dto.SearchResponse;
import com.example.Ott.entity.Movie;
import com.example.Ott.service.SearchService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/search")
@CrossOrigin(origins = "*")
public class SearchController {

    private final SearchService service;

    public SearchController(SearchService service) {
        this.service = service;
    }

    @GetMapping
    public SearchResponse search(@RequestParam(required = false) String q,
                                 @RequestParam(required = false) String genre,
                                 @RequestParam(required = false) String language,
                                 @RequestParam(required = false) String type,
                                 @RequestParam(required = false) Integer yearFrom,
                                 @RequestParam(required = false) Integer yearTo,
                                 @RequestParam(defaultValue = "") String sort,
                                 @RequestParam(defaultValue = "0") int page,
                                 @RequestParam(defaultValue = "20") int size) {
        return service.search(q, genre, language, type, yearFrom, yearTo, sort, page, size);
    }

    @GetMapping("/suggestions")
    public List<String> suggestions(@RequestParam(required = false) String q) {
        return service.suggestions(q);
    }

    @GetMapping("/filters")
    public SearchFilters filters() {
        return service.filters();
    }

    @GetMapping("/fuzzy")
    public List<FuzzyResult> fuzzy(@RequestParam String q,
                                   @RequestParam(defaultValue = "70") int percent,
                                   @RequestParam(defaultValue = "20") int size) {
        return service.fuzzy(q, percent, size);
    }

    @GetMapping("/latest")
    public List<Movie> latest(@RequestParam(defaultValue = "added") String by,
                              @RequestParam(defaultValue = "10") int size) {
        return service.latest(by, size);
    }

    @GetMapping("/{id:\\d+}")
    public Movie byId(@PathVariable Integer id) {
        return service.getById(id);
    }

    @GetMapping("/start={letter}")
    public SearchResponse startsWith(@PathVariable String letter,
                                     @RequestParam(defaultValue = "0") int page,
                                     @RequestParam(defaultValue = "50") int size) {
        return service.startsWith(letter, page, size);
    }
}
