package com.example.Ott.dto;

import com.example.Ott.entity.BannerMovie;

/** What the preview endpoint returns: just what the video player needs. */
public record MoviePreviewResponse(Long movieId, String title, String posterUrl,
                                   String bannerUrl, String previewUrl) {

    public static MoviePreviewResponse from(BannerMovie m) {
        return new MoviePreviewResponse(m.getId(), m.getTitle(), m.getPosterUrl(),
                m.getBannerUrl(), m.getPreviewUrl());
    }
}
