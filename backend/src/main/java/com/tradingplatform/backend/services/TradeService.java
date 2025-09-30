package com.tradingplatform.backend.services;

import com.tradingplatform.backend.dto.MarketDataDto;
import com.tradingplatform.backend.dto.TradeRequestDto;
import com.tradingplatform.backend.models.PortfolioItem;
import com.tradingplatform.backend.models.Trade;
import com.tradingplatform.backend.models.User;
import com.tradingplatform.backend.repositories.TradeRepository;
import com.tradingplatform.backend.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class TradeService {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private TradeRepository tradeRepository;
    @Autowired
    private MarketDataService marketDataService;

    public User executeBuyOrder(String userEmail, TradeRequestDto tradeRequest) {
        // ... existing buy logic is unchanged ...
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        MarketDataDto quote = marketDataService.getQuote(tradeRequest.getSymbol());
        BigDecimal price = quote.getPrice();
        BigDecimal totalCost = price.multiply(tradeRequest.getQuantity());

        if (user.getBalance().compareTo(totalCost) < 0) {
            throw new RuntimeException("Insufficient funds to execute trade");
        }

        user.setBalance(user.getBalance().subtract(totalCost));

        Optional<PortfolioItem> existingItem = user.getPortfolio().stream()
                .filter(item -> item.getSymbol().equalsIgnoreCase(tradeRequest.getSymbol()))
                .findFirst();

        if (existingItem.isPresent()) {
            PortfolioItem item = existingItem.get();
            item.setQuantity(item.getQuantity().add(tradeRequest.getQuantity()));
        } else {
            PortfolioItem newItem = new PortfolioItem();
            newItem.setSymbol(tradeRequest.getSymbol());
            newItem.setQuantity(tradeRequest.getQuantity());
            user.getPortfolio().add(newItem);
        }

        User updatedUser = userRepository.save(user);

        Trade trade = new Trade();
        trade.setUserId(updatedUser.getId());
        trade.setSymbol(tradeRequest.getSymbol());
        trade.setOrderType("MARKET");
        trade.setTransactionType("BUY");
        trade.setQuantity(tradeRequest.getQuantity());
        trade.setPrice(price);
        trade.setTimestamp(LocalDateTime.now());
        tradeRepository.save(trade);

        return updatedUser;
    }

    // ** NEW METHOD FOR SELLING **
    public User executeSellOrder(String userEmail, TradeRequestDto tradeRequest) {
        // 1. Find the user
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 2. Find the stock in their portfolio
        PortfolioItem stockToSell = user.getPortfolio().stream()
                .filter(item -> item.getSymbol().equalsIgnoreCase(tradeRequest.getSymbol()))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("You do not own shares of " + tradeRequest.getSymbol()));

        // 3. Validate the user has enough shares to sell
        if (stockToSell.getQuantity().compareTo(tradeRequest.getQuantity()) < 0) {
            throw new RuntimeException("You do not have enough shares to sell. You own: " + stockToSell.getQuantity());
        }

        // 4. Get the current market price
        MarketDataDto quote = marketDataService.getQuote(tradeRequest.getSymbol());
        BigDecimal price = quote.getPrice();

        // 5. Calculate the total value of the sale
        BigDecimal totalValue = price.multiply(tradeRequest.getQuantity());

        // 6. Update user balance by adding the sale value
        user.setBalance(user.getBalance().add(totalValue));

        // 7. Update user portfolio by subtracting the quantity
        stockToSell.setQuantity(stockToSell.getQuantity().subtract(tradeRequest.getQuantity()));

        // 8. If the quantity of the stock is now zero, remove it from the portfolio
        if (stockToSell.getQuantity().compareTo(BigDecimal.ZERO) == 0) {
            user.getPortfolio().remove(stockToSell);
        }
        
        // 9. Save the updated user
        User updatedUser = userRepository.save(user);
        
        // 10. Create and save a trade record for the sale
        Trade trade = new Trade();
        trade.setUserId(updatedUser.getId());
        trade.setSymbol(tradeRequest.getSymbol());
        trade.setOrderType("MARKET");
        trade.setTransactionType("SELL");
        trade.setQuantity(tradeRequest.getQuantity());
        trade.setPrice(price);
        trade.setTimestamp(LocalDateTime.now());
        tradeRepository.save(trade);

        return updatedUser;
    }
}