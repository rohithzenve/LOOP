package com.example.Ott.entity;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDateTime;

@Entity
@Table(name = "user_preferences")
public class UserPreference {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long userId;                
    private String favoriteGenres;      
    private String favoriteLanguages;   
    private LocalDateTime updatedAt;    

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

    public void update(String favoriteGenres, String favoriteLanguages) {
        this.favoriteGenres = favoriteGenres;
        this.favoriteLanguages = favoriteLanguages;
        this.updatedAt = LocalDateTime.now();
    }
}
