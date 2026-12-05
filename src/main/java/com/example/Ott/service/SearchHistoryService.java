package com.example.Ott.service;
import com.example.Ott.dto.TrendingSearch;
import com.example.Ott.entity.SearchHistory;
import com.example.Ott.repository.SearchHistoryRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

@Service
public class SearchHistoryService {

    private static final int MAX_RECENT = 10;
    private static final int MAX_TRENDING = 10;

    private final SearchHistoryRepository repository;

    public SearchHistoryService(SearchHistoryRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public void record(Long userId, String text) {
        String clean = text == null ? "" : text.trim().toLowerCase(Locale.ROOT);
        if (clean.length() < 2 || clean.length() > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Search text must have 2 to 100 characters");
        }
        repository.save(new SearchHistory(userId, clean));
    }
    public List<String> recent(Long userId) {
        Set<String> distinct = new LinkedHashSet<>();
        for (SearchHistory row : repository.findTop30ByUserIdOrderBySearchedAtDesc(userId)) {
            distinct.add(row.getSearchText());
        }
        List<String> all = new ArrayList<>(distinct);
        return all.size() > MAX_RECENT ? new ArrayList<>(all.subList(0, MAX_RECENT)) : all;
    }

    
    @Transactional
    public void clear(Long userId) {
        repository.deleteByUserId(userId);
    }

    public List<TrendingSearch> trending() {
        List<TrendingSearch> result = new ArrayList<>();
        for (Object[] row : repository.countByText()) {
            if (result.size() == MAX_TRENDING) {
                break;
            }
            result.add(new TrendingSearch((String) row[0], ((Number) row[1]).longValue()));
        }
        return result;
    }
}
