package com.example.Ott.dto;

// One entry of the "trending searches" list: the text and how many times it was searched.
public record TrendingSearch(String text, long count) {
}
