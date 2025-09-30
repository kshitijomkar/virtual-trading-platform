package com.tradingplatform.backend.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties; // Import this
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import java.math.BigDecimal;

@Data
// This annotation tells Jackson to simply ignore any properties in the JSON
// that do not have a corresponding field in this class.
@JsonIgnoreProperties(ignoreUnknown = true)
public class MarketDataDto {
    @JsonProperty("01. symbol")
    private String symbol;

    @JsonProperty("05. price")
    private BigDecimal price;

    @JsonProperty("09. change")
    private BigDecimal change;

    @JsonProperty("10. change percent")
    private String changePercent;
}