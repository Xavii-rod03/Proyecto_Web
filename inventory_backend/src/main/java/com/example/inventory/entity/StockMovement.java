package com.example.inventory.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "stock_movements")
public class StockMovement {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(optional=false)
  @JoinColumn(name="product_id")
  private Product product;

  @Enumerated(EnumType.STRING)
  private MovementType type;

  private Integer quantity;
  private String note;
  private LocalDateTime createdAt = LocalDateTime.now();

  // getters/setters
  public Long getId(){ return id; }
  public void setId(Long id){ this.id = id; }
  public Product getProduct(){ return product; }
  public void setProduct(Product product){ this.product = product; }
  public MovementType getType(){ return type; }
  public void setType(MovementType type){ this.type = type; }
  public Integer getQuantity(){ return quantity; }
  public void setQuantity(Integer quantity){ this.quantity = quantity; }
  public String getNote(){ return note; }
  public void setNote(String note){ this.note = note; }
  public LocalDateTime getCreatedAt(){ return createdAt; }
  public void setCreatedAt(LocalDateTime createdAt){ this.createdAt = createdAt; }
}
