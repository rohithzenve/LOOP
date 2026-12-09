package com.example.Ott.dto;
import com.example.Ott.entity.Movie;
import java.util.List;

public record SearchResponse(long totalResults, int totalPages, int page, int size, List<Movie> results) {
}
