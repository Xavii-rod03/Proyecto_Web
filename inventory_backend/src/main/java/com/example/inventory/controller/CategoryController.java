package com.example.inventory.controller;

import com.example.inventory.entity.Category;
import com.example.inventory.service.CategoryService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {
  private final CategoryService svc;
  public CategoryController(CategoryService svc){ this.svc = svc; }

  @GetMapping public List<Category> list(){ return svc.list(); }
  @GetMapping("/{id}") public Category get(@PathVariable Long id){ return svc.get(id); }
  @PostMapping public Category create(@RequestBody Category c){ return svc.create(c); }
  @PutMapping("/{id}") public Category update(@PathVariable Long id, @RequestBody Category c){ return svc.update(id,c); }
  @DeleteMapping("/{id}") public void delete(@PathVariable Long id){ svc.delete(id); }
}
