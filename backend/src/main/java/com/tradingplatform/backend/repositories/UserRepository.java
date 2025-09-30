package com.tradingplatform.backend.repositories;

import com.tradingplatform.backend.models.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface UserRepository extends MongoRepository<User, String> {
    /**
     * Spring Data MongoDB will automatically create the implementation for this method
     * based on its name. It will search for a user by their email field.
     *
     * @param email The email to search for.
     * @return An Optional<User> which contains the user if found, or is empty if not.
     * Optional is used to avoid NullPointerExceptions.
     */
    Optional<User> findByEmail(String email);
}