package com.example.cartservice.dto;

import lombok.Data;

@Data
public class ProductResponseDto {
    private Integer id;
    private String name;
    private double price;
    private Integer stock;
}
