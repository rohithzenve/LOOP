package com.example.Ott.service;

import com.example.Ott.entity.BannerMovie;
import com.example.Ott.entity.Watchlist;
import com.example.Ott.repository.BannerMovieRepository;
import com.example.Ott.repository.WatchlistRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;

@Service
public class WatchlistService {

    private final WatchlistRepository watchlistRepository;
    private final BannerMovieRepository movieRepository;

    public WatchlistService(WatchlistRepository watchlistRepository,
                            BannerMovieRepository movieRepository) {
        this.watchlistRepository = watchlistRepository;
        this.movieRepository = movieRepository;
    }

   
    public void add(Long userId, Long movieId) {
       
        BannerMovie movie = movieRepository.findById(movieId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Movie not found: " + movieId));
       
        if (watchlistRepository.existsByUserIdAndMovieId(userId, movieId)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Movie is already in the watchlist");
        }
      
        watchlistRepository.save(new Watchlist(userId, movieId, movie.getTitle()));
    }

    // remove from watchlist
    @Transactional   // a delete query must run inside a transaction
    public void remove(Long userId, Long movieId) {
        long deleted = watchlistRepository.deleteByUserIdAndMovieId(userId, movieId);
        if (deleted == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Movie is not in the watchlist");
        }
    }

    
    public List<BannerMovie> getWatchlist(Long userId) {
        List<Watchlist> rows = watchlistRepository.findByUserIdOrderByAddedAtDesc(userId);
        List<BannerMovie> movies = new ArrayList<>();
           for (Watchlist row : rows) {
            movieRepository.findById(row.getMovieId()).ifPresent(movies::add); }
        return movies; }

    
    public boolean contains(Long userId, Long movieId) {
        return watchlistRepository.existsByUserIdAndMovieId(userId, movieId);
    }
}
