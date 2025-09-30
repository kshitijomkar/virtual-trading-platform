package com.tradingplatform.backend.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class ChartDataPointDto {
    private String time; // The date, e.g., "2025-09-29"
    private BigDecimal open;
    private BigDecimal high;
    private BigDecimal low;
    private BigDecimal close;
}