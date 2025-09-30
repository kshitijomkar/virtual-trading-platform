package com.tradingplatform.backend.controllers;

import com.tradingplatform.backend.dto.ChartDataPointDto;
import com.tradingplatform.backend.dto.MarketDataDto;
import com.tradingplatform.backend.services.MarketDataService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/market")
public class MarketDataController {

    @Autowired
    private MarketDataService marketDataService;

    @GetMapping("/quote/{symbol}")
    public ResponseEntity<MarketDataDto> getMarketData(@PathVariable String symbol) {
        MarketDataDto quote = marketDataService.getQuote(symbol);
        return ResponseEntity.ok(quote);
    }
    
    // ** NEW ENDPOINT FOR HISTORICAL DATA **
    @GetMapping("/history/{symbol}")
    public ResponseEntity<List<ChartDataPointDto>> getHistoricalData(@PathVariable String symbol) {
        List<ChartDataPointDto> history = marketDataService.getTimeSeries(symbol);
        return ResponseEntity.ok(history);
    }
}