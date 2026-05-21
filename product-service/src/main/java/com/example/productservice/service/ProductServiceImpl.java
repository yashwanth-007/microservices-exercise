package com.example.productservice.service;

import com.example.productservice.entity.Product;
import com.example.productservice.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;

    @Override
    public Product createProduct(Product product) {
        log.info("Creating product: {}", product.getName());
        return productRepository.save(product);
    }

    @Override
    public Product getProductById(Integer id) {
        log.info("Fetching product with id: {}", id);
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
    }

    @Override
    public List<Product> getAllProducts() {
        log.info("Fetching all products");
        return productRepository.findAll();
    }

    @Override
    public Product updateProduct(Integer id, Product product) {
        log.info("Updating product with id: {}", id);
        Product existing = getProductById(id);
        existing.setName(product.getName());
        existing.setPrice(product.getPrice());
        existing.setStock(product.getStock());
        return productRepository.save(existing);
    }

    @Override
    public void deleteProduct(Integer id) {
        log.info("Deleting product with id: {}", id);
        productRepository.deleteById(id);
    }


    @Override
    public Page<Product> getProductsPaginated(int page, int size, String sortBy) {
        log.info("Fetching paginated products - page: {}, size: {}, sortBy: {}", page, size, sortBy);
        PageRequest pageRequest = PageRequest.of(page, size, Sort.by(sortBy).ascending());
        return productRepository.findAll(pageRequest);
    }

    @Override
    public List<Product> getProductsAbovePrice(Double price) {
        log.info("Fetching products with price above: {}", price);
        return productRepository.findAll()
                .stream()
                .filter(p -> p.getPrice() > price)
                .sorted(Comparator.comparingDouble(Product::getPrice))
                .collect(Collectors.toList());
    }


}