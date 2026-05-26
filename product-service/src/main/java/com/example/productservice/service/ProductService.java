package com.example.productservice.service;

import com.example.productservice.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public interface ProductService {
    Product createProduct(Product product);
    Product getProductById(Integer id);
    List<Product> getAllProducts();
    Product updateProduct(Integer id, Product product);
    void deleteProduct(Integer id);
    Page<Product> getProductsPaginated(int page, int size, String sortBy);
    List<Product> getProductsAbovePrice(Double price);

    // NEW
    List<Product> getProductsAbovePriceNative(Double minPrice);
    List<Product> getLowStockProducts(Integer threshold);
}