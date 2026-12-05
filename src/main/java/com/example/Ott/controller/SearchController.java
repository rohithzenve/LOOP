package com.example.Ott.controller;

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

// URLs start with /api/search
// The page calls these URLs with JavaScript and shows the answer on the SAME page
// (no redirect to another page).
@RestController
@RequestMapping("/api/search")
@CrossOrigin(origins = "*")
public class SearchController {

    private final SearchService service;

    public SearchController(SearchService service) {
        this.service = service;
    }

    // GET /api/search?q=nolan dark&genre=action&language=english&type=movie&yearFrom=2000&yearTo=2024&sort=relevance&page=0&size=20
    // q: words in any order. They are looked for in title, director, cast and genres.
    // sort = relevance (default when q is given) | year | oldest | title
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

    // GET /api/search/suggestions?q=vik  -> up to 8 titles while the user is typing
    @GetMapping("/suggestions")
    public List<String> suggestions(@RequestParam(required = false) String q) {
        return service.suggestions(q);
    }

    // GET /api/search/filters  -> genres, languages and types for the drop-downs
    @GetMapping("/filters")
    public SearchFilters filters() {
        return service.filters();
    }

    // GET /api/search/77  -> the movie with id 77 (404 if there is no such movie)
    // {id:\\d+} means the id must be a number, so "start=a" is not mistaken for an id.
    @GetMapping("/{id:\\d+}")
    public Movie byId(@PathVariable Integer id) {
        return service.getById(id);
    }

    // GET /api/search/start=a  -> all movies whose title starts with "a", A to Z
    // GET /api/search/start=ab -> titles starting with "ab"
    // Optional: ?page=0&size=50
    @GetMapping("/start={letter}")
    public SearchResponse startsWith(@PathVariable String letter,
                                     @RequestParam(defaultValue = "0") int page,
                                     @RequestParam(defaultValue = "50") int size) {
        return service.startsWith(letter, page, size);
    }
}
