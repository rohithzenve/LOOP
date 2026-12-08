package com.example.Ott.dto;

import com.example.Ott.entity.Movie;

public record FuzzyResult(Movie movie, int matchPercent) {
}
