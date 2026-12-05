package com.example.Ott.entity;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDateTime;

@Entity
@Table(name = "search_history")
public class SearchHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;              
    private String searchText;        
    private LocalDateTime searchedAt; 
    protected SearchHistory() {
    }

    public SearchHistory(Long userId, String searchText) {
        this.userId = userId;
        this.searchText = searchText;
        this.searchedAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public String getSearchText() { return searchText; }
    public LocalDateTime getSearchedAt() { return searchedAt; }
}
