package com.example.cartservice.client;

import com.example.cartservice.dto.ProductResponseDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

@Component
@RequiredArgsConstructor
@Slf4j
public class ProductServiceClient {

    private final WebClient productServiceClient;

    public ProductResponseDto getProductById(Integer productId) {
        log.info("Calling product-service for productId: {}", productId);
        try {
            return productServiceClient
                    .get()
                    .uri("/api/products/{id}", productId)
                    .retrieve()
                    .bodyToMono(ProductResponseDto.class)
                    .block(); // blocking call — async comes in Step 1K
        } catch (WebClientResponseException.NotFound e) {
            log.error("Product not found with id: {}", productId);
            throw new RuntimeException("Product not found with id: " + productId);
        } catch (Exception e) {
            log.error("Error calling product-service: {}", e.getMessage());
            throw new RuntimeException("Product service unavailable");
        }
    }
}