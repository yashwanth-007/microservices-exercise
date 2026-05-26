package com.example.cartservice.service;

import com.example.cartservice.client.ProductServiceClient;
import com.example.cartservice.dto.ProductResponseDto;
import com.example.cartservice.entity.Cart;
import com.example.cartservice.entity.CartItem;
import com.example.cartservice.repository.CartItemRepository;
import com.example.cartservice.repository.CartRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public abstract class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductServiceClient productServiceClient;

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
                .orElseThrow(() -> new RuntimeException("Cart not found with id: " + id));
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
            throw new RuntimeException(
                    "Insufficient stock. Available: " + product.getStock() +
                            ", Requested: " + quantity);
        }

        log.info("Stock validated for product: {} — proceeding to add item", product.getName());


        CartItem item = CartItem.builder()
                .cartId(cartId)
                .productId(productId)
                .quantity(quantity)
                .build();
        return cartItemRepository.save(item);
    }

    @Override
    public List<CartItem> getItemsByCartId(Integer cartId) {
        log.info("Fetching items for cartId: {}", cartId);
        return cartItemRepository.findByCartId(cartId);
    }
}
