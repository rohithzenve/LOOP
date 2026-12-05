package com.example.Ott.service;
import com.example.Ott.entity.RecentlyViewed;
import com.example.Ott.repository.RecentlyViewedRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
import java.util.Optional;

@Service
public class RecentlyViewedService {

    private final RecentlyViewedRepository repository;

    public RecentlyViewedService(RecentlyViewedRepository repository) {
        this.repository = repository;
    }

    @Transactional  
    public void record(Long userId, Long movieId) {
       
        Optional<RecentlyViewed> existing = repository.findByUserIdAndMovieId(userId, movieId);
        if (existing.isPresent()) {
            RecentlyViewed row = existing.get();
            row.markViewedNow();
            repository.save(row);
            return;
        }
        
        int copied = repository.copyMovieToRecentlyViewed(userId, movieId);
        
        if (copied == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Movie not found: " + movieId);
        }
    }

    public List<RecentlyViewed> getRecent(Long userId) {
        return repository.findTop10ByUserIdOrderByViewedAtDesc(userId);
    }

    // Clear the user's whole history.
    @Transactional
    public void clear(Long userId) {
        repository.deleteByUserId(userId);
    }
}
