package com.tradingplatform.backend.services; // <-- THIS LINE IS NOW CORRECT

import com.tradingplatform.backend.dto.MarketDataDto;
import com.tradingplatform.backend.dto.TradeRequestDto;
import com.tradingplatform.backend.models.PortfolioItem;
import com.tradingplatform.backend.models.Trade;
import com.tradingplatform.backend.models.User;
import com.tradingplatform.backend.repositories.TradeRepository;
import com.tradingplatform.backend.repositories.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;


@ExtendWith(MockitoExtension.class)
public class TradeServiceTest {

    @Mock
    private UserRepository userRepository;
    @Mock
    private TradeRepository tradeRepository;
    @Mock
    private MarketDataService marketDataService;

    @InjectMocks
    private TradeService tradeService;

    private User testUser;
    private TradeRequestDto tradeRequest;
    private MarketDataDto marketQuote;

    @BeforeEach
    void setUp() {
        testUser = new User();
        testUser.setEmail("test@example.com");
        testUser.setBalance(new BigDecimal("10000"));
        testUser.setPortfolio(new ArrayList<>());

        tradeRequest = new TradeRequestDto();
        tradeRequest.setSymbol("AAPL");
        tradeRequest.setQuantity(new BigDecimal("10"));

        marketQuote = new MarketDataDto();
        marketQuote.setSymbol("AAPL");
        marketQuote.setPrice(new BigDecimal("150"));
    }

    @Test
    void testExecuteBuyOrder_Success() {
        // Arrange
        when(userRepository.findByEmail(anyString())).thenReturn(Optional.of(testUser));
        when(marketDataService.getQuote(anyString())).thenReturn(marketQuote);
        when(userRepository.save(any(User.class))).thenReturn(testUser);

        // Act
        User updatedUser = tradeService.executeBuyOrder("test@example.com", tradeRequest);

        // Assert
        assertEquals(0, new BigDecimal("8500").compareTo(updatedUser.getBalance()));
        assertEquals(1, updatedUser.getPortfolio().size());
        PortfolioItem item = updatedUser.getPortfolio().get(0);
        assertEquals("AAPL", item.getSymbol());
        assertEquals(0, new BigDecimal("10").compareTo(item.getQuantity()));
        
        verify(userRepository).save(any(User.class));
        verify(tradeRepository).save(any(Trade.class));
    }

    @Test
    void testExecuteBuyOrder_InsufficientFunds() {
        // Arrange
        testUser.setBalance(new BigDecimal("1000"));
        when(userRepository.findByEmail(anyString())).thenReturn(Optional.of(testUser));
        when(marketDataService.getQuote(anyString())).thenReturn(marketQuote);

        // Act & Assert
        RuntimeException exception = assertThrows(RuntimeException.class, () -> {
            tradeService.executeBuyOrder("test@example.com", tradeRequest);
        });

        assertEquals("Insufficient funds to execute trade", exception.getMessage());
    }
}