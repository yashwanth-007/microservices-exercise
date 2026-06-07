package com.example.productservice.entity;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "products")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @NotBlank(message = "Product name is required")
    @Column(nullable = false)
    private String name;

    @NotNull(message = "Product price is required")
    @DecimalMin(value = "0.0", message = "Product price must be 0 or greater")
    @Column(nullable = false)
    private Double price;

    @NotNull(message = "Product stock is required")
    @Min(value = 0, message = "Product stock must be 0 or greater")
    @Column(nullable = false)
    private Integer stock;
}
