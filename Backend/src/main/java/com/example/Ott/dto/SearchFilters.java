package com.example.Ott.dto;

import java.util.List;

public record SearchFilters(List<String> genres, List<String> languages, List<String> contentTypes) {
}
