package com.example.productservice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CartEventDto {
    private String eventType;
    private String cartId;
    private String productId;
    private Integer quantity;
}
