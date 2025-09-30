package com.tradingplatform.backend.controllers;

import com.tradingplatform.backend.dto.UserProfileDto;
import com.tradingplatform.backend.models.User;
import com.tradingplatform.backend.repositories.UserRepository;
import com.tradingplatform.backend.services.AdminService; // Import AdminService
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private AdminService adminService; // Inject the new service

    @GetMapping("/users")
    public ResponseEntity<List<UserProfileDto>> getAllUsers() {
        List<User> users = userRepository.findAll();
        
        List<UserProfileDto> userProfiles = users.stream().map(user -> {
            UserProfileDto dto = new UserProfileDto();
            dto.setId(user.getId());
            dto.setEmail(user.getEmail());
            dto.setBalance(user.getBalance());
            dto.setPortfolio(user.getPortfolio());
            dto.setRole(user.getRole());
            return dto;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(userProfiles);
    }

    // ** NEW ENDPOINT TO RESET BALANCE **
    @PostMapping("/users/{userId}/reset-balance")
    public ResponseEntity<?> resetBalance(@PathVariable String userId) {
        try {
            User updatedUser = adminService.resetUserBalance(userId);
            // Map to DTO to avoid sending password
            UserProfileDto dto = new UserProfileDto();
            dto.setId(updatedUser.getId());
            dto.setEmail(updatedUser.getEmail());
            dto.setBalance(updatedUser.getBalance());
            dto.setPortfolio(updatedUser.getPortfolio());
            dto.setRole(updatedUser.getRole());
            return ResponseEntity.ok(dto);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}