package com.example.Ott.entity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDateTime;

@Entity
@Table(name = "watchlist")
public class Watchlist {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)  
    private Long id;
    private Long userId;              
    private Long movieId;             


    private String contentType;     
    private String title;
    @Column(columnDefinition = "TEXT")
    private String description;
    private Integer year;
    private String genres;
    private String language;
    private String ageRating;         
    @Column(name = "`cast`", columnDefinition = "TEXT")   
    private String cast;
    private String director;
    private String duration;
    private String thumbnailUrl;      
    private String bannerUrl;         
    private LocalDateTime crawledAt;  

    private LocalDateTime addedAt;    
    private LocalDateTime updatedAt;   
    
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
