package com.tradingplatform.backend.controllers;

import com.tradingplatform.backend.dto.TradeRequestDto;
import com.tradingplatform.backend.models.Trade;
import com.tradingplatform.backend.models.User;
import com.tradingplatform.backend.repositories.TradeRepository;
import com.tradingplatform.backend.repositories.UserRepository;
import com.tradingplatform.backend.services.TradeService;
import jakarta.validation.Valid; // Import Valid
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trades")
public class TradeController {

    // ... (Autowired fields are the same)
    @Autowired
    private TradeService tradeService;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private TradeRepository tradeRepository;


    @PostMapping("/buy")
    public ResponseEntity<?> executeBuyTrade(Authentication authentication, @Valid @RequestBody TradeRequestDto tradeRequest) {
        // ... (method body is the same)
        String userEmail = authentication.getName();
        try {
            User updatedUser = tradeService.executeBuyOrder(userEmail, tradeRequest);
            return ResponseEntity.ok(updatedUser.getPortfolio());
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/sell")
    public ResponseEntity<?> executeSellTrade(Authentication authentication, @Valid @RequestBody TradeRequestDto tradeRequest) {
        // ... (method body is the same)
        String userEmail = authentication.getName();
        try {
            User updatedUser = tradeService.executeSellOrder(userEmail, tradeRequest);
            return ResponseEntity.ok(updatedUser.getPortfolio());
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/history")
    public ResponseEntity<List<Trade>> getTradeHistory(Authentication authentication) {
        // ... (method body is the same)
        String userEmail = authentication.getName();
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        List<Trade> trades = tradeRepository.findByUserIdOrderByTimestampDesc(user.getId());
        return ResponseEntity.ok(trades);
    }
}