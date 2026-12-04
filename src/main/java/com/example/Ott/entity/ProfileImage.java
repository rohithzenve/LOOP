package com.example.Ott.entity;



import jakarta.persistence.*;

@Entity
@Table(name = "profile_images")
public class ProfileImage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Lob
    @Column(nullable = false, columnDefinition = "LONGBLOB")
    private byte[] data;

    @Column(nullable = false)
    private String contentType;

    public Long getId() {
    	return id; 
    	}
    
    public User getUser() { 
    	
    	return user; 
    	}
    
    public void setUser(User user) { 
    	this.user = user;
    	}
    
    public byte[] getData() {
    	return data;
    	}
    
    public void setData(byte[] data) {
    	this.data = data; 
    	}
    
    public String getContentType() { 
    	return contentType;
    	}
    
    public void setContentType(String contentType) {
    	this.contentType = contentType;
    	}
}