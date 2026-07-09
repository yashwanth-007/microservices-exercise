package com.example.productservice.controller;

import com.example.productservice.entity.Product;
import com.example.productservice.service.ProductService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/products")
public class ProductController {

    private static final Logger log = LoggerFactory.getLogger(ProductController.class);

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // POST /api/products
    @PostMapping
    public ResponseEntity<Product> createProduct(@Valid @RequestBody Product product) {
        // Optional debug pause: set -Ddebug.pause.controller=true to enable a short sleep
        if (Boolean.getBoolean("debug.pause.controller")) {
            log.info("Debug pause enabled in createProduct - sleeping 60s to allow debugger attach");
            try {
                Thread.sleep(60000);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }

        log.info("POST /api/products");
        Product created = productService.createProduct(product);
        log.info("Created product id={}", created.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
    // GET /api/products/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Integer id) {
        log.info("GET /api/products/{}", id);
        return ResponseEntity.ok(productService.getProductById(id));
    }

    // GET /api/products
    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {
        log.info("GET /api/products");
        return ResponseEntity.ok(productService.getAllProducts());
    }

    @GetMapping("/paginated")
    public ResponseEntity<Page<Product>> getProductsPaginated(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "id") String sortBy) {
        log.info("GET /api/products/paginated - page={}, size={}, sortBy={}", page, size, sortBy);
        return ResponseEntity.ok(productService.getProductsPaginated(page, size, sortBy));
    }

    // GET /api/products/filter?minPrice=500
    @GetMapping("/filter")
    public ResponseEntity<List<Product>> getProductsAbovePrice(
            @RequestParam Double minPrice) {
        log.info("GET /api/products/filter?minPrice={}", minPrice);
        return ResponseEntity.ok(productService.getProductsAbovePrice(minPrice));
    }

    // GET /api/products/native/low-stock?threshold=10
    @GetMapping("/native/low-stock")
    public ResponseEntity<List<Product>> getLowStockProducts(
            @RequestParam Integer threshold) {
        log.info("GET /api/products/native/low-stock?threshold={}", threshold);
        return ResponseEntity.ok(productService.getLowStockProducts(threshold));
    }


    @GetMapping("/filter-native")
    public List<Product> getProductsAbovePriceNative(@RequestParam Double minPrice) {
        return productService.getProductsAbovePriceNative(minPrice);
    }


    // PUT /api/products/{id}
    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(
            @PathVariable Integer id,
            @Valid @RequestBody Product product) {
        log.info("PUT /api/products/{}", id);
        return ResponseEntity.ok(productService.updateProduct(id, product));
    }

    // DELETE /api/products/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Integer id) {
        log.info("DELETE /api/products/{}", id);
        productService.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }
}
