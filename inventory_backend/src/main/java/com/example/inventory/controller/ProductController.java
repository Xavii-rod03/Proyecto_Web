package com.example.inventory.controller;

import com.example.inventory.entity.Product;
import com.example.inventory.service.ProductService;
import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;

@RestController
@RequestMapping("/api/products")
public class ProductController {
  private final ProductService svc;
  public ProductController(ProductService svc){ this.svc = svc; }

  @GetMapping
  public Page<Product> list(@RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "10") int size){
    return svc.list(PageRequest.of(page,size));
  }

  @GetMapping("/{id}") public Product get(@PathVariable Long id){ return svc.findById(id).orElseThrow(); }

  @PostMapping
  public Product create(@RequestBody Product p){ Long catId = p.getCategory() != null ? p.getCategory().getId() : null; return svc.create(p, catId); }

  @PutMapping("/{id}") public Product update(@PathVariable Long id, @RequestBody Product p){ Long catId = p.getCategory() != null ? p.getCategory().getId() : null; return svc.update(id,p,catId); }

  @DeleteMapping("/{id}") public void delete(@PathVariable Long id){ svc.delete(id); }
}
