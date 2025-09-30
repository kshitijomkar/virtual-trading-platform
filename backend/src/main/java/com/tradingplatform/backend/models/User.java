package com.tradingplatform.backend.models;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * @Document: Specifies the collection name in MongoDB. If omitted, it would be
 *            'user'.
 * @Data: A Lombok annotation that automatically generates getters, setters,
 *        toString(),
 *        equals(), and hashCode() methods. This keeps our code clean.
 */
@Document(collection = "users")
@Data
public class User {

    /**
     * @Id: Marks this field as the primary key for the document.
     */
    @Id
    private String id;

    /**
     * @Indexed(unique = true): Creates a unique index on the 'email' field in
     *                 MongoDB.
     *                 This ensures that no two users can register with the same
     *                 email address.
     */
    @Indexed(unique = true)
    private String email;

    private String password;

    private Role role;

    private BigDecimal balance;

    // Add a list to hold the user's stock portfolio
    private List<PortfolioItem> portfolio = new ArrayList<>();

    private LocalDateTime createdAt;
}