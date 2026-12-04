package com.example.Ott.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

// One row per user: the genres and languages the user likes.
// Lists are stored as simple text, for example "Action,Thriller".
@Entity
@Table(name = "user_preferences")
public class UserPreference {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;                // column user_id
    private String favoriteGenres;      // column favorite_genres
    private String favoriteLanguages;   // column favorite_languages
    private LocalDateTime updatedAt;    // column updated_at

    protected UserPreference() {
    }

    public UserPreference(Long userId, String favoriteGenres, String favoriteLanguages) {
        this.userId = userId;
        this.favoriteGenres = favoriteGenres;
        this.favoriteLanguages = favoriteLanguages;
        this.updatedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public Long getUserId() {
        return userId;
    }

    public String getFavoriteGenres() {
        return favoriteGenres;
    }

    public String getFavoriteLanguages() {
        return favoriteLanguages;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    // used when the user changes their preferences
    public void update(String favoriteGenres, String favoriteLanguages) {
        this.favoriteGenres = favoriteGenres;
        this.favoriteLanguages = favoriteLanguages;
        this.updatedAt = LocalDateTime.now();
    }
}
