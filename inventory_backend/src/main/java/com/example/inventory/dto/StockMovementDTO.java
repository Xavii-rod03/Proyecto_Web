package com.example.inventory.dto;

import jakarta.validation.constraints.*;

public class StockMovementDTO {
  @NotNull private Long productId;
  @NotNull private String type;
  @Min(1) private Integer quantity;
  private String note;

  public Long getProductId(){ return productId; }
  public void setProductId(Long productId){ this.productId = productId; }
  public String getType(){ return type; }
  public void setType(String type){ this.type = type; }
  public Integer getQuantity(){ return quantity; }
  public void setQuantity(Integer quantity){ this.quantity = quantity; }
  public String getNote(){ return note; }
  public void setNote(String note){ this.note = note; }
}
