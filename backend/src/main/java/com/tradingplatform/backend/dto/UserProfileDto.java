package com.tradingplatform.backend.dto;

import com.tradingplatform.backend.models.PortfolioItem;
import com.tradingplatform.backend.models.Role;
import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
public class UserProfileDto {
    private String id;
    private String email;
    private Role role;
    private BigDecimal balance;
    private List<PortfolioItem> portfolio;
}