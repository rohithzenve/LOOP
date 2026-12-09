package com.example.Ott.repository;
import com.example.Ott.entity.SearchHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface SearchHistoryRepository extends JpaRepository<SearchHistory, Long> {
   
    List<SearchHistory> findTop30ByUserIdOrderBySearchedAtDesc(Long userId);
   
    long deleteByUserId(Long userId);

 
    @Query("""
        SELECT h.searchText, COUNT(h) FROM SearchHistory h
        GROUP BY h.searchText
        ORDER BY COUNT(h) DESC, h.searchText ASC
        """)
    List<Object[]> countByText();
}
