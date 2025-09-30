package com.tradingplatform.backend.controllers;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * @RestController: This annotation marks the class as a controller where every method
 * returns a domain object instead of a view. It's shorthand for including
 * @Controller and @ResponseBody.
 *
 * @RequestMapping("/api"): This maps HTTP requests with the path starting with "/api"
 * to be handled by this class.
 *
 * @CrossOrigin(...): This annotation enables Cross-Origin Resource Sharing (CORS)
 * for this controller. It's a security mechanism that browsers use to restrict
 * web pages from making requests to a different domain than the one that served the page.
 * Here, we are explicitly allowing our frontend at "http://localhost:3000" to make requests.
 */
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class HealthCheckController {

    /**
     * @GetMapping("/health"): This maps HTTP GET requests for "/api/health" to this method.
     * When a client sends a GET request to that URL, this method will be executed.
     *
     * @return A simple JSON-like string confirming the backend status. Spring automatically
     * handles converting this to a proper HTTP response with a Content-Type of application/json
     * if we returned a Java object, but a simple string works for this test.
     */
    @GetMapping("/health")
    public String healthCheck() {
        return "{\"status\": \"Backend is up and running!\"}";
    }
}