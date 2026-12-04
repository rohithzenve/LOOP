package com.example.Ott.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

// One row = one user opened one movie.
// The full movie data is copied from movies_500 into this row.
// Opening the same movie again only changes viewedAt.
@Entity
@Table(name = "recently_viewed")
public class RecentlyViewed {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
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

    private LocalDateTime viewedAt;   // viewed_at

    // JPA needs an empty constructor. New rows are created by the SQL in RecentlyViewedRepository.
    protected RecentlyViewed() {
    }

    // used when the user opens the same movie again
    public void markViewedNow() {
        this.viewedAt = LocalDateTime.now();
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
    public LocalDateTime getViewedAt() { return viewedAt; }
}
