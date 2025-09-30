package com.tradingplatform.backend.models;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class PortfolioItem {
    private String symbol;
    private BigDecimal quantity;
    // We can add more fields later, like average cost
}