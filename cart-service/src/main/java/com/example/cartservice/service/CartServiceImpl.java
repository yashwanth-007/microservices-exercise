package com.example.cartservice.service;

import com.example.cartservice.client.ProductServiceClient;
import com.example.cartservice.dto.CartEvent;
import com.example.cartservice.dto.ProductResponseDto;
import com.example.cartservice.entity.Cart;
import com.example.cartservice.entity.CartItem;
import com.example.cartservice.kafka.CartEventProducer;
import com.example.cartservice.repository.CartItemRepository;
import com.example.cartservice.repository.CartRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import com.example.cartservice.exception.*;

import java.util.List;
import java.util.concurrent.CompletableFuture;

@Service
@RequiredArgsConstructor
@Slf4j
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductServiceClient productServiceClient;
    private final CartEventProducer cartEventProducer;

    @Override
    public Cart createCart(Integer userId) {
        log.info("Creating cart for userId: {}", userId);
        Cart cart = Cart.builder()
                .userId(userId)
                .build();
        return cartRepository.save(cart);
    }

    @Override
    public Cart getCartById(Integer id) {
        log.info("Fetching cart with id: {}", id);
        return cartRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found with id: " + id));
    }

    @Override
    public CartItem addItemToCart(Integer cartId, Integer productId, Integer quantity) {
        log.info("Adding productId: {} to cartId: {}", productId, cartId);

        // Verify cart exists
        getCartById(cartId);

        ProductResponseDto product = productServiceClient.getProductById(productId);

        if (product.getStock() < quantity) {
            log.error("Insufficient stock for productId: {}. Available: {}, Requested: {}",
                    productId, product.getStock(), quantity);
            throw new InsufficientStockException(
                    "Insufficient stock. Available: " + product.getStock() +
                            ", Requested: " + quantity);
        }

        log.info("Stock validated for product: {} — proceeding to add item", product.getName());


        CartItem item = CartItem.builder()
                .cartId(cartId)
                .productId(productId)
                .quantity(quantity)
                .build();
        CartItem saved = cartItemRepository.save(item);

        CartEvent event = CartEvent.builder()
                .cartId(cartId)
                .productId(productId)
                .quantity(quantity)
                .eventType("ITEM_ADDED")
                .build();
        cartEventProducer.publishCartEvent(event);

        return saved;

    }

    @Override
    public List<CartItem> getItemsByCartId(Integer cartId) {
        log.info("Fetching items for cartId: {}", cartId);
        return cartItemRepository.findByCartId(cartId);
    }

    @Override
    public ProductResponseDto getProductDetails(Integer productId) {
        log.info("Fetching product details for productId: {}", productId);
        return productServiceClient.getProductById(productId);
    }

    @Override
    public CartItem addItemToCartAsync(Integer cartId, Integer productId, Integer quantity)
            throws Exception {

        log.info("Starting async cart item addition — cartId: {}, productId: {}, quantity: {}",
                cartId, productId, quantity);

        // Verify cart exists (quick local DB check — no need to async this)
        getCartById(cartId);

        // Launch both tasks in parallel
        CompletableFuture<ProductResponseDto> productFuture =
                productServiceClient.getProductByIdAsync(productId);

        CompletableFuture<Boolean> stockFuture = productFuture.thenApplyAsync(product -> {
            log.info("Validating stock for productId: {} — thread: {}",
                    productId, Thread.currentThread().getName());
            return product.getStock() >= quantity;
        });

        // Wait for both to complete
        CompletableFuture.allOf(productFuture, stockFuture).join();

        // Extract results
        ProductResponseDto product = productFuture.get();
        Boolean stockAvailable = stockFuture.get();

        log.info("Async tasks complete — product: {}, stockAvailable: {}",
                product.getName(), stockAvailable);

        if (!stockAvailable) {
            log.error("Insufficient stock — available: {}, requested: {}",
                    product.getStock(), quantity);
            throw new InsufficientStockException(
                    "Insufficient stock. Available: " + product.getStock() +
                            ", Requested: " + quantity);
        }

        // Save cart item
        CartItem item = CartItem.builder()
                .cartId(cartId)
                .productId(productId)
                .quantity(quantity)
                .build();
        CartItem saved = cartItemRepository.save(item);

        // Publish Kafka event
        CartEvent event = CartEvent.builder()
                .cartId(cartId)
                .productId(productId)
                .quantity(quantity)
                .eventType("ITEM_ADDED")
                .build();
        cartEventProducer.publishCartEvent(event);

        return saved;
    }

}
