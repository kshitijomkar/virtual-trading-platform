package com.tradingplatform.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor // Lombok annotation to create a constructor with all fields
public class JwtResponse {
    private String token;
}