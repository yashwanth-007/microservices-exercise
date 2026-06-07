package com.example.cartservice.controller;

import com.example.cartservice.dto.ProductResponseDto;
import com.example.cartservice.entity.Cart;
import com.example.cartservice.entity.CartItem;
import com.example.cartservice.service.CartService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/carts")
@RequiredArgsConstructor
@Slf4j
public class CartController {

    private final CartService cartService;

    // POST /api/carts?userId=1
    @PostMapping
    public ResponseEntity<Cart> createCart(@RequestParam Integer userId) {
        log.info("POST /api/carts?userId={}", userId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(cartService.createCart(userId));
    }

    // GET /api/carts/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Cart> getCartById(@PathVariable Integer id) {
        log.info("GET /api/carts/{}", id);
        return ResponseEntity.ok(cartService.getCartById(id));
    }

    // POST /api/carts/{cartId}/items
    @PostMapping("/{cartId}/items")
    public ResponseEntity<CartItem> addItemToCart(
            @PathVariable Integer cartId,
            @RequestParam Integer productId,
            @RequestParam Integer quantity) {
        log.info("POST /api/carts/{}/items - productId={}, quantity={}", cartId, productId, quantity);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(cartService.addItemToCart(cartId, productId, quantity));
    }

    // GET /api/carts/{cartId}/items
    @GetMapping("/{cartId}/items")
    public ResponseEntity<List<CartItem>> getItemsByCartId(@PathVariable Integer cartId) {
        log.info("GET /api/carts/{}/items", cartId);
        return ResponseEntity.ok(cartService.getItemsByCartId(cartId));
    }

    @GetMapping("/products/{productId}")
    public ResponseEntity<ProductResponseDto> getProductDetails(
            @PathVariable Integer productId) {
        log.info("GET /api/carts/products/{}", productId);
        return ResponseEntity.ok(cartService.getProductDetails(productId));
    }

    // POST /api/carts/{cartId}/items/async
    @PostMapping("/{cartId}/items/async")
    public ResponseEntity<CartItem> addItemToCartAsync(
            @PathVariable Integer cartId,
            @RequestParam Integer productId,
            @RequestParam Integer quantity) {
        log.info("POST /api/carts/{}/items/async - productId={}, quantity={}",
                cartId, productId, quantity);
        try {
            CartItem saved = cartService.addItemToCartAsync(cartId, productId, quantity);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        } catch (Exception e) {
            log.error("Async cart item addition failed: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

}