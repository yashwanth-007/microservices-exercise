package com.example.cartservice.client;

import com.example.cartservice.dto.ProductResponseDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;
import com.example.cartservice.exception.ProductServiceException;
import com.example.cartservice.exception.ResourceNotFoundException;

import java.util.concurrent.CompletableFuture;

@Component
@RequiredArgsConstructor
@Slf4j
public class ProductServiceClient {

    private final WebClient webClient;

    public ProductResponseDto getProductById(Integer productId) {
        log.info("Calling product-service for productId: {}", productId);
        try {
            return fetchProduct(productId);
        } catch (WebClientResponseException.NotFound e) {
            log.error("Product not found with id: {}", productId);
            throw new ResourceNotFoundException("Product not found with id: " + productId);
        } catch (Exception e) {
            log.error("Error calling product-service: {}", e.getMessage(), e);
            throw new ProductServiceException("Product service unavailable", e);
        }
    }

    @Async("taskExecutor")
    public CompletableFuture<ProductResponseDto> getProductByIdAsync(Integer productId) {
        log.info("Calling product-service (async) for productId: {} - thread: {}",
                productId, Thread.currentThread().getName());
        try {
            ProductResponseDto product = fetchProduct(productId);
            return CompletableFuture.completedFuture(product);
        } catch (WebClientResponseException.NotFound e) {
            log.error("Product not found with id: {}", productId);
            return failedFuture(new RuntimeException("Product not found with id: " + productId, e));
        } catch (Exception e) {
            log.error("Error calling product-service: {}", e.getMessage(), e);
            return failedFuture(new RuntimeException("Product service unavailable", e));
        }
    }

    private ProductResponseDto fetchProduct(Integer productId) {
        return webClient
                .get()
                .uri("/api/products/{id}", productId)
                .retrieve()
                .bodyToMono(ProductResponseDto.class)
                .block();
    }

    private CompletableFuture<ProductResponseDto> failedFuture(RuntimeException exception) {
        CompletableFuture<ProductResponseDto> future = new CompletableFuture<>();
        future.completeExceptionally(exception);
        return future;
    }

}
