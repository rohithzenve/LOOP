package com.example.Ott.repository;




import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Ott.entity.SocialAccount;

import java.util.Optional;

public interface SocialAccountRepository
        extends JpaRepository<SocialAccount, Long> {

    Optional<SocialAccount> findByProviderAndProviderUserId(
            String provider, String providerUserId);
}
