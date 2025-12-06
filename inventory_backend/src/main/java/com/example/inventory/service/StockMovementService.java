package com.example.inventory.service;

import com.example.inventory.entity.StockMovement;
import com.example.inventory.entity.MovementType;
import com.example.inventory.entity.Product;
import com.example.inventory.repository.StockMovementRepository;
import com.example.inventory.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class StockMovementService {
  private final StockMovementRepository repo;
  private final ProductRepository productRepo;
  public StockMovementService(StockMovementRepository r, ProductRepository p){ this.repo = r; this.productRepo = p; }

  @Transactional
  public StockMovement register(StockMovement movement){
    Product prod = productRepo.findById(movement.getProduct().getId()).orElseThrow();
    if(movement.getType() == MovementType.OUT && prod.getStock() < movement.getQuantity()){
      throw new RuntimeException("Insufficient stock");
    }
    int newStock = movement.getType() == MovementType.IN ? prod.getStock() + movement.getQuantity() : prod.getStock() - movement.getQuantity();
    prod.setStock(newStock);
    productRepo.save(prod);
    return repo.save(movement);
  }
}
