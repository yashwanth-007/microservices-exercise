package com.example.cartservice.service;

import com.example.cartservice.dto.ProductResponseDto;
import com.example.cartservice.entity.Cart;
import com.example.cartservice.entity.CartItem;
import java.util.List;

public interface CartService {

    Cart createCart(Integer userId);
    Cart getCartById(Integer id);
    CartItem addItemToCart(Integer cartId, Integer productId, Integer quantity);
    List<CartItem> getItemsByCartId(Integer cartId);

    ProductResponseDto getProductDetails(Integer productId);

    CartItem addItemToCartAsync(Integer cartId, Integer productId, Integer quantity)
            throws Exception;

}
