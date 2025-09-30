package com.tradingplatform.backend.models;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed; // Import this
import org.springframework.data.mongodb.core.mapping.Document;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Document(collection = "trades")
@Data
public class Trade {
    @Id
    private String id;
    
    @Indexed // Add this annotation for faster lookups
    private String userId;
    
    private String symbol;
    private String orderType;
    private String transactionType;
    private BigDecimal quantity;
    private BigDecimal price;
    private LocalDateTime timestamp;
}