package com.example.inventory.controller;

import com.example.inventory.entity.StockMovement;
import com.example.inventory.service.StockMovementService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/stock")
public class StockController {
  private final StockMovementService svc;
  public StockController(StockMovementService svc){ this.svc = svc; }

  @PostMapping
  public StockMovement register(@RequestBody StockMovement m){ return svc.register(m); }
}
