package com.example.Ott.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 * One row of the "banner_movies" table.
 * Read-only: only getters, because this module only serves data to the frontend.
 */
@Entity
@Table(name = "banner_movies")
public class BannerMovie {

    @Id
    @Column(name = "id")
    private Long id;

    @Column(name = "title")
    private String title;

    @Column(name = "description")
    private String description;

    @Column(name = "release_year")
    private Integer releaseYear;

    @Column(name = "duration_minutes")
    private Integer durationMinutes;

    @Column(name = "language")
    private String language;

    @Column(name = "genre")
    private String genre;            // e.g. "Action, Thriller"

    @Column(name = "certificate")
    private String certificate;      // U, U/A 16+, A

    @Column(name = "rating")
    private Double rating;

    @Column(name = "popularity")
    private Integer popularity;      // higher = more popular

    @Column(name = "poster_url")
    private String posterUrl;

    @Column(name = "banner_url")
    private String bannerUrl;

    @Column(name = "preview_url")    // NEW column - see add_preview_column.sql
    private String previewUrl;       // ~20 second preview clip link

    protected BannerMovie() { }      // required by JPA

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public Integer getReleaseYear() { return releaseYear; }
    public Integer getDurationMinutes() { return durationMinutes; }
    public String getLanguage() { return language; }
    public String getGenre() { return genre; }
    public String getCertificate() { return certificate; }
    public Double getRating() { return rating; }
    public Integer getPopularity() { return popularity; }
    public String getPosterUrl() { return posterUrl; }
    public String getBannerUrl() { return bannerUrl; }
    public String getPreviewUrl() { return previewUrl; }
}
