package com.example.Ott.service;
import com.example.Ott.entity.Watchlist;
import com.example.Ott.repository.WatchlistRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
public class WatchlistService {

    private final WatchlistRepository watchlistRepository;

    public WatchlistService(WatchlistRepository watchlistRepository) {
        this.watchlistRepository = watchlistRepository;
    }

    @Transactional  
    public void add(Long userId, Long movieId) {
       
        if (watchlistRepository.existsByUserIdAndMovieId(userId, movieId)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Movie is already in the watchlist");
        }
       
        int copied = watchlistRepository.copyMovieToWatchlist(userId, movieId);
        
        if (copied == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Movie not found: " + movieId);
        }
    }

    @Transactional   
    public void remove(Long userId, Long movieId) {
        long deleted = watchlistRepository.deleteByUserIdAndMovieId(userId, movieId);
        if (deleted == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Movie is not in the watchlist");
        }
    }

    
    public List<Watchlist> getWatchlist(Long userId) {
        return watchlistRepository.findByUserIdOrderByAddedAtDesc(userId);
    }

    
    public boolean contains(Long userId, Long movieId) {
        return watchlistRepository.existsByUserIdAndMovieId(userId, movieId);
    }
}
