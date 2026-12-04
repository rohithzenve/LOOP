package com.example.Ott.dto;


import com.example.Ott.entity.SubProfile;

public record SubProfileResponse(
        Long id,
        String name,
        String avatar,
        boolean kids,
        boolean defaultProfile) {

    public static SubProfileResponse from(SubProfile p) {
        return new SubProfileResponse(
                p.getId(), p.getName(), p.getAvatar(),
                p.isKids(), p.isDefaultProfile());
    }
}