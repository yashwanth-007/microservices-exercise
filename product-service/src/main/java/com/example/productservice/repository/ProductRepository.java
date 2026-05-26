package com.example.productservice.repository;

import com.example.productservice.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Integer> {

    // Native query — fetch products above a certain price
    @Query(value = "SELECT * FROM products WHERE price > :minPrice ORDER BY price ASC",
            nativeQuery = true)
    List<Product> findProductsAbovePrice(@Param("minPrice") Double minPrice);

    // Native query — fetch products with low stock (below threshold)
    @Query(value = "SELECT * FROM products WHERE stock < :threshold ORDER BY stock ASC",
            nativeQuery = true)
    List<Product> findLowStockProducts(@Param("threshold") Integer threshold);

}