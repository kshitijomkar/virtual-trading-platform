package com.tradingplatform.backend.repositories;

import com.tradingplatform.backend.models.Trade;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List; // Import List

public interface TradeRepository extends MongoRepository<Trade, String> {
    
    // This method will find all trades for a given user ID and sort them
    // by the timestamp in descending order (most recent first).
    List<Trade> findByUserIdOrderByTimestampDesc(String userId);
}