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


@RestController
@RequestMapping("/api/banner-movies")
@CrossOrigin(origins = "*")
public class BannerMovieController {

    private final BannerMovieService service;

    public BannerMovieController(BannerMovieService service) {
        this.service = service;
    }

    
    @GetMapping("/home")
    public List<BannerMovie> home() {
        return service.getHomeMovies();
    }

    
    @GetMapping
    public List<BannerMovie> browse(@RequestParam(required = false) String q,
                                  @RequestParam(required = false) String genre,
                                     @RequestParam(required = false) String language,
                                     @RequestParam(defaultValue = "popularity") String sort,
                                @RequestParam(defaultValue = "0") int page,
                                    @RequestParam(defaultValue = "50") int size) {
        return service.browse(q, genre, language, sort, page, size);
    }

    
    @GetMapping("/view-more")
    public List<BannerMovie> viewMore() {
        return service.browse(null, null, null, "popularity", 0, 300);
    }

    
    @GetMapping("/genre/{genre}")
    public List<BannerMovie> byGenre(@PathVariable String genre,
                                     @RequestParam(defaultValue = "300") int size) {
        return service.getByGenre(genre, size);
    }

    
    @GetMapping("/languages")
    public List<String> languages() {
        return service.getLanguages();
    }

    @GetMapping("/genres")
    public List<String> genres() {
        return service.getGenres();
    }

    
    @GetMapping("/{id}")
    public BannerMovie one(@PathVariable Long id) {
        return service.getById(id);
    }

    
    @GetMapping("/{id}/preview")
    public MoviePreviewResponse preview(@PathVariable Long id) {
        return service.getPreview(id);
    }
}
