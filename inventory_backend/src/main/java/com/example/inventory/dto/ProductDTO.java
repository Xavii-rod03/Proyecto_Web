package com.example.inventory.dto;

import java.math.BigDecimal;
import jakarta.validation.constraints.*;

public class ProductDTO {
  private Long id;

  @NotBlank
  private String name;

  private String description;

  @NotNull
  private Long categoryId;

  @DecimalMin("0.0")
  private BigDecimal price;

  @Min(0)
  private Integer stock;

  // getters/setters
  public Long getId(){ return id; }
  public void setId(Long id){ this.id = id; }
  public String getName(){ return name; }
  public void setName(String name){ this.name = name; }
  public String getDescription(){ return description; }
  public void setDescription(String description){ this.description = description; }
  public Long getCategoryId(){ return categoryId; }
  public void setCategoryId(Long categoryId){ this.categoryId = categoryId; }
  public BigDecimal getPrice(){ return price; }
  public void setPrice(BigDecimal price){ this.price = price; }
  public Integer getStock(){ return stock; }
  public void setStock(Integer stock){ this.stock = stock; }
}
