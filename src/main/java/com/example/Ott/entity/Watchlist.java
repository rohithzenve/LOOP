package com.example.Ott.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

// One row = one movie saved by one user.
// The full movie data is copied from movies_500 into this row when the user adds the movie.
@Entity
@Table(name = "watchlist")
public class Watchlist {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)   // MySQL AUTO_INCREMENT
    private Long id;

    private Long userId;              // user_id
    private Long movieId;             // movie_id = id in movies_500

    // ---- copy of the movie data ----
    private String contentType;       // content_type
    private String title;
    @Column(columnDefinition = "TEXT")
    private String description;
    private Integer year;
    private String genres;
    private String language;
    private String ageRating;         // age_rating
    @Column(name = "`cast`", columnDefinition = "TEXT")   // `cast` needs back-ticks in MySQL
    private String cast;
    private String director;
    private String duration;
    private String thumbnailUrl;      // thumbnail_url
    private String bannerUrl;         // banner_url
    private LocalDateTime crawledAt;  // crawled_at

    private LocalDateTime addedAt;    // added_at
    private LocalDateTime updatedAt;  // updated_at

    // JPA needs an empty constructor. Rows are created by the SQL in WatchlistRepository.
    protected Watchlist() {
    }

    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public Long getMovieId() { return movieId; }
    public String getContentType() { return contentType; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public Integer getYear() { return year; }
    public String getGenres() { return genres; }
    public String getLanguage() { return language; }
    public String getAgeRating() { return ageRating; }
    public String getCast() { return cast; }
    public String getDirector() { return director; }
    public String getDuration() { return duration; }
    public String getThumbnailUrl() { return thumbnailUrl; }
    public String getBannerUrl() { return bannerUrl; }
    public LocalDateTime getCrawledAt() { return crawledAt; }
    public LocalDateTime getAddedAt() { return addedAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
