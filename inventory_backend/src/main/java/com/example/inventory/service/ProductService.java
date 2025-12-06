package com.example.inventory.service;

import com.example.inventory.entity.Product;
import com.example.inventory.entity.Category;
import com.example.inventory.repository.ProductRepository;
import com.example.inventory.repository.CategoryRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProductService {
  private final ProductRepository productRepo;
  private final CategoryRepository categoryRepo;
  public ProductService(ProductRepository p, CategoryRepository c){ this.productRepo = p; this.categoryRepo = c; }

  public Page<Product> list(Pageable pageable){ return productRepo.findAll(pageable); }
  public Optional<Product> findById(Long id){ return productRepo.findById(id); }

  @Transactional
  public Product create(Product p, Long categoryId){
    Category cat = categoryRepo.findById(categoryId).orElse(null);
    p.setCategory(cat);
    return productRepo.save(p);
  }

  @Transactional
  public Product update(Long id, Product p, Long categoryId){
    Product exist = productRepo.findById(id).orElseThrow();
    exist.setName(p.getName());
    exist.setDescription(p.getDescription());
    exist.setPrice(p.getPrice());
    exist.setStock(p.getStock());
    Category cat = categoryRepo.findById(categoryId).orElse(null);
    exist.setCategory(cat);
    return productRepo.save(exist);
  }

  public void delete(Long id){ productRepo.deleteById(id); }
}
