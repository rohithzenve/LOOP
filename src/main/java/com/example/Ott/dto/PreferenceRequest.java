package com.example.Ott.dto;

// The JSON body the frontend sends when saving preferences:
// { "favoriteGenres": "Action,Thriller", "favoriteLanguages": "Tamil,Hindi" }
public record PreferenceRequest(String favoriteGenres, String favoriteLanguages) {
}
