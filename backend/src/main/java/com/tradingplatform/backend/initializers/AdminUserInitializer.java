package com.tradingplatform.backend.initializers;

import com.tradingplatform.backend.models.Role;
import com.tradingplatform.backend.models.User;
import com.tradingplatform.backend.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Component
public class AdminUserInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Check if an admin user already exists
        if (!userRepository.findByEmail("admin@tradingplatform.com").isPresent()) {
            User adminUser = new User();
            adminUser.setEmail("admin@tradingplatform.com");
            adminUser.setPassword(passwordEncoder.encode("admin123")); // Use a strong password in production
            adminUser.setRole(Role.ADMIN);
            adminUser.setBalance(new BigDecimal("9999999.00"));
            adminUser.setPortfolio(new java.util.ArrayList<>());
            adminUser.setCreatedAt(LocalDateTime.now());
            
            userRepository.save(adminUser);
            System.out.println(">>> Admin user created: admin@tradingplatform.com <<<");
        }
    }
}