package com.tradingplatform.backend.services;

import com.tradingplatform.backend.models.User;
import com.tradingplatform.backend.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
public class AdminService {

    @Autowired
    private UserRepository userRepository;

    public User resetUserBalance(String userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with ID: " + userId));
        
        user.setBalance(new BigDecimal("10000.00")); // Reset to default
        
        return userRepository.save(user);
    }
}