package com.tradingplatform.backend.dto;

import jakarta.validation.constraints.NotNull; // Import NotNull
import jakarta.validation.constraints.Positive; // Import Positive
import lombok.Data;
import java.math.BigDecimal;

@Data
public class TradeRequestDto {
    private String symbol;

    @NotNull(message = "Quantity cannot be null.")
    @Positive(message = "Quantity must be a positive number.")
    private BigDecimal quantity;
}