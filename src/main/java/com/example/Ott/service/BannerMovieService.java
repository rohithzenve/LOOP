package com.example.Ott.service;

import com.example.Ott.dto.MoviePreviewResponse;
import com.example.Ott.entity.BannerMovie;
import com.example.Ott.repository.BannerMovieRepository;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.Arrays;
import java.util.List;
import java.util.Locale;

/** Business logic of the banner-movie module. Controllers call this; this calls the repository. */
@Service
@Transactional(readOnly = true)
public class BannerMovieService {

    private static final int HOME_SIZE = 20;
    private static final int MAX_PAGE_SIZE = 300;

    private final BannerMovieRepository repo;

    public BannerMovieService(BannerMovieRepository repo) {
        this.repo = repo;
    }

    /** Home page: 20 most popular movies. */
    public List<BannerMovie> getHomeMovies() {
        return repo.findAll(PageRequest.of(0, HOME_SIZE, sortFor("popularity"))).getContent();
    }

    /** Browse / search / filter / sort / paginate. Every argument is optional. */
    public List<BannerMovie> browse(String q, String genre, String language,
                                    String sort, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(page, 0), clampSize(size), sortFor(sort));
        return repo.search(clean(q), clean(genre), clean(language), pageable);
    }

    /** Category pages: horror, comedy, action, romance, kids, or any genre word. */
    public List<BannerMovie> getByGenre(String genre, int size) {
        Pageable pageable = PageRequest.of(0, clampSize(size), sortFor("popularity"));
        if ("kids".equalsIgnoreCase(genre)) {
            return repo.findKids(pageable);
        }
        return repo.search("", clean(genre), "", pageable);
    }

    public BannerMovie getById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Movie not found: " + id));
    }

    public MoviePreviewResponse getPreview(Long id) {
        return MoviePreviewResponse.from(getById(id));
    }

    public List<String> getLanguages() {
        return repo.findDistinctLanguages();
    }

    /** "Action, Thriller" + "Action, Drama" -> [Action, Drama, Thriller] */
    public List<String> getGenres() {
        return repo.findDistinctGenreStrings().stream()
                .flatMap(s -> Arrays.stream(s.split("[,/|]")))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .distinct()
                .sorted(String.CASE_INSENSITIVE_ORDER)
                .toList();
    }

    // ---------- helpers ----------

    private static String clean(String s) {
        return s == null ? "" : s.trim().toLowerCase(Locale.ROOT);
    }

    private static int clampSize(int size) {
        return Math.min(Math.max(size, 1), MAX_PAGE_SIZE);
    }

    /** Only these sort names are allowed (anything else falls back to popularity). */
    private static Sort sortFor(String sort) {
        String s = sort == null ? "popularity" : sort.toLowerCase(Locale.ROOT);
        return switch (s) {
            case "year"   -> Sort.by(Sort.Direction.DESC, "releaseYear");   // newest release first
            case "oldest" -> Sort.by(Sort.Direction.ASC, "releaseYear");
            case "rating" -> Sort.by(Sort.Direction.DESC, "rating");
            case "title"  -> Sort.by(Sort.Direction.ASC, "title");
            default       -> Sort.by(Sort.Direction.DESC, "popularity");
        };
    }
}
