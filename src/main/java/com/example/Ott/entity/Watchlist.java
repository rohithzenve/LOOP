package com.example.Ott.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

// One row = one movie saved by one user.
@Entity
@Table(name = "watchlist")
public class Watchlist {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)   // MySQL AUTO_INCREMENT
    private Long id;

    private Long userId;             // column user_id
    private Long movieId;            // column movie_id
    private String title;            // column title (copy of the movie title)
    private LocalDateTime addedAt;   // column added_at
    private LocalDateTime updatedAt; // column updated_at

    // JPA needs an empty constructor
    protected Watchlist() {
    }

    public Watchlist(Long userId, Long movieId, String title) {
        this.userId = userId;
        this.movieId = movieId;
        this.title = title;
        this.addedAt = LocalDateTime.now();
        this.updatedAt = this.addedAt;   // same time when the row is created
    }

    public Long getId() {
        return id;
    }

    public Long getUserId() {
        return userId;
    }

    public Long getMovieId() {
        return movieId;
    }

    public String getTitle() {
        return title;
    }

    public LocalDateTime getAddedAt() {
        return addedAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}
