package com.example.cartservice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CartEvent {
    private Integer cartId;
    private Integer productId;
    private Integer quantity;
    private String eventType; // e.g. "ITEM_ADDED"
}