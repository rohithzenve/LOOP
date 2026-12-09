package com.example.Ott.entity;


import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "sub_profiles",
       uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "name"}))
public class SubProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, length = 20)
    private String name;

    private String avatar;       

    private boolean kids = false;

    private boolean defaultProfile = false;

    private LocalDateTime createdAt;

    public SubProfile() {}

    @PrePersist
    public void onCreate() {
        createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getAvatar() { return avatar; }
    public void setAvatar(String avatar) { this.avatar = avatar; }

    public boolean isKids() { return kids; }
    public void setKids(boolean kids) { this.kids = kids; }

    public boolean isDefaultProfile() { return defaultProfile; }
    public void setDefaultProfile(boolean defaultProfile) { this.defaultProfile = defaultProfile; }

    public LocalDateTime getCreatedAt() { return createdAt; }
}