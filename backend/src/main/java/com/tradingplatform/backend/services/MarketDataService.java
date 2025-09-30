package com.tradingplatform.backend.services;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tradingplatform.backend.dto.ChartDataPointDto;
import com.tradingplatform.backend.dto.MarketDataDto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.Cacheable; // Import this
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.List;

@Service
public class MarketDataService {

    @Autowired
    private RestTemplate restTemplate;

    @Value("${polygon.api.key}")
    private String apiKey;

    private final ObjectMapper objectMapper = new ObjectMapper();

    // This cache will store results for 2 minutes. The key is the symbol.
    @Cacheable(value = "marketQuotes", key = "#symbol")
    public MarketDataDto getQuote(String symbol) {
        // ... (method content is unchanged)
        String url = String.format(
            "https://api.polygon.io/v2/aggs/ticker/%s/prev?adjusted=true&apiKey=%s",
            symbol, apiKey
        );
        try {
            String jsonResponse = restTemplate.getForObject(url, String.class);
            JsonNode root = objectMapper.readTree(jsonResponse);
            JsonNode results = root.path("results").get(0);

            if (results == null || results.isEmpty()) {
                throw new RuntimeException("Could not retrieve quote for symbol: " + symbol);
            }
            BigDecimal price = results.get("c").decimalValue();
            BigDecimal openPrice = results.get("o").decimalValue();
            BigDecimal change = price.subtract(openPrice);
            BigDecimal changePercentValue = BigDecimal.ZERO;
            if (openPrice.compareTo(BigDecimal.ZERO) != 0) {
                 changePercentValue = change.divide(openPrice, 4, RoundingMode.HALF_UP).multiply(new BigDecimal("100"));
            }
            MarketDataDto quote = new MarketDataDto();
            quote.setSymbol(results.get("T").asText());
            quote.setPrice(price);
            quote.setChange(change);
            quote.setChangePercent(String.format("%.2f%%", changePercentValue));
            return quote;
        } catch (IOException | NullPointerException e) {
            throw new RuntimeException("Failed to parse market data response from Polygon.io for symbol: " + symbol, e);
        }
    }

    // This cache will store results for 10 minutes. The key is the symbol.
    @Cacheable(value = "marketHistory", key = "#symbol")
    public List<ChartDataPointDto> getTimeSeries(String symbol) {
        // ... (method content is unchanged)
        LocalDate today = LocalDate.now();
        LocalDate fromDate = today.minusDays(120);
        String url = String.format(
            "https://api.polygon.io/v2/aggs/ticker/%s/range/1/day/%s/%s?adjusted=true&sort=asc&apiKey=%s",
            symbol, fromDate, today, apiKey
        );
        try {
            String jsonResponse = restTemplate.getForObject(url, String.class);
            JsonNode root = objectMapper.readTree(jsonResponse);
            JsonNode results = root.path("results");

            if (results == null || !results.isArray()) {
                throw new RuntimeException("Could not retrieve time series for symbol: " + symbol);
            }
            List<ChartDataPointDto> dataPoints = new ArrayList<>();
            for (JsonNode node : results) {
                ChartDataPointDto dataPoint = new ChartDataPointDto();
                long timestamp = node.get("t").asLong();
                dataPoint.setTime(Instant.ofEpochMilli(timestamp).atZone(ZoneOffset.UTC).toLocalDate().toString());
                dataPoint.setOpen(node.get("o").decimalValue());
                dataPoint.setHigh(node.get("h").decimalValue());
                dataPoint.setLow(node.get("l").decimalValue());
                dataPoint.setClose(node.get("c").decimalValue());
                dataPoints.add(dataPoint);
            }
            return dataPoints;
        } catch (IOException | NullPointerException e) {
            throw new RuntimeException("Failed to parse time series response from Polygon.io for symbol: " + symbol, e);
        }
    }
}