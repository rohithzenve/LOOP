package com.example.Ott.controller;

import com.example.Ott.dto.MoviePreviewResponse;
import com.example.Ott.entity.BannerMovie;
import com.example.Ott.service.BannerMovieService;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Read-only API for the banner_movies table.
 * Base URL: /api/banner-movies
 */
@RestController
@RequestMapping("/api/banner-movies")
@CrossOrigin(origins = "*")
public class BannerMovieController {

    private final BannerMovieService service;

    public BannerMovieController(BannerMovieService service) {
        this.service = service;
    }

    /** GET /api/banner-movies/home  -> 20 most popular movies */
    @GetMapping("/home")
    public List<BannerMovie> home() {
        return service.getHomeMovies();
    }

    /**
     * GET /api/banner-movies?q=vik&genre=action&language=tamil&sort=year&page=0&size=50
     * All parameters are optional. sort = popularity (default) | year | oldest | rating | title
     */
    @GetMapping
    public List<BannerMovie> browse(@RequestParam(required = false) String q,
                                    @RequestParam(required = false) String genre,
                                    @RequestParam(required = false) String language,
                                    @RequestParam(defaultValue = "popularity") String sort,
                                    @RequestParam(defaultValue = "0") int page,
                                    @RequestParam(defaultValue = "50") int size) {
        return service.browse(q, genre, language, sort, page, size);
    }

    /** GET /api/banner-movies/view-more  -> up to 300 movies */
    @GetMapping("/view-more")
    public List<BannerMovie> viewMore() {
        return service.browse(null, null, null, "popularity", 0, 300);
    }

    /** GET /api/banner-movies/genre/horror  (also comedy, action, romance, kids, ...) */
    @GetMapping("/genre/{genre}")
    public List<BannerMovie> byGenre(@PathVariable String genre,
                                     @RequestParam(defaultValue = "300") int size) {
        return service.getByGenre(genre, size);
    }

    /** GET /api/banner-movies/languages  -> ["Hindi","Tamil",...] */
    @GetMapping("/languages")
    public List<String> languages() {
        return service.getLanguages();
    }

    /** GET /api/banner-movies/genres  -> ["Action","Comedy",...] */
    @GetMapping("/genres")
    public List<String> genres() {
        return service.getGenres();
    }

    /** GET /api/banner-movies/5  -> one movie (details page) */
    @GetMapping("/{id}")
    public BannerMovie one(@PathVariable Long id) {
        return service.getById(id);
    }

    /** GET /api/banner-movies/5/preview  -> preview clip info for the player */
    @GetMapping("/{id}/preview")
    public MoviePreviewResponse preview(@PathVariable Long id) {
        return service.getPreview(id);
    }
}
