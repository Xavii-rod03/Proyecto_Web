package com.example.inventory.service;

import com.example.inventory.entity.Category;
import com.example.inventory.repository.CategoryRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CategoryService {
  private final CategoryRepository repo;
  public CategoryService(CategoryRepository repo){ this.repo = repo; }

  public List<Category> list(){ return repo.findAll(); }
  public Category get(Long id){ return repo.findById(id).orElseThrow(); }
  public Category create(Category c){ return repo.save(c); }
  public Category update(Long id, Category c){
    Category exist = get(id);
    exist.setName(c.getName());
    exist.setDescription(c.getDescription());
    return repo.save(exist);
  }
  public void delete(Long id){ repo.deleteById(id); }
}
