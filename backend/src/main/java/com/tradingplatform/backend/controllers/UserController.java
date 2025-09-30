package com.tradingplatform.backend.controllers;

import com.tradingplatform.backend.dto.UserProfileDto;
import com.tradingplatform.backend.models.User;
import com.tradingplatform.backend.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/profile")
    public ResponseEntity<?> getUserProfile(Authentication authentication) {
        String userEmail = authentication.getName();
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found for email: " + userEmail));

        // Map the User entity to a safe DTO to avoid sending the password
        UserProfileDto userProfileDto = new UserProfileDto();
        userProfileDto.setId(user.getId());
        userProfileDto.setEmail(user.getEmail());
        userProfileDto.setRole(user.getRole());
        userProfileDto.setBalance(user.getBalance());
        userProfileDto.setPortfolio(user.getPortfolio());

        return ResponseEntity.ok(userProfileDto);
    }
}