import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Product, ProductsService } from '../../../core/services/products.service';
import { CategoriesService } from '../../../core/services/categories.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-products-form',
  template: `
    <mat-card>
      <mat-card-title>{{ isEdit ? 'Editar' : 'Crear' }} Producto</mat-card-title>

      <form [formGroup]="form" (ngSubmit)="save()">

        <mat-form-field appearance="outline">
          <mat-label>Nombre</mat-label>
          <input matInput formControlName="name">
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Descripción</mat-label>
          <input matInput formControlName="description">
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Categoría</mat-label>
          <mat-select formControlName="categoryId">
            <mat-option *ngFor="let c of categories" [value]="c.id">
              {{ c.name }}
            </mat-option>
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Precio</mat-label>
          <input matInput type="number" formControlName="price">
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Stock</mat-label>
          <input matInput type="number" formControlName="stock">
        </mat-form-field>

        <div style="margin-top: 12px;">
          <button mat-flat-button color="primary" type="submit" [disabled]="form.invalid">
            {{ isEdit ? 'Actualizar' : 'Crear' }}
          </button>
        </div>

      </form>
    </mat-card>
  `
})
export class ProductsFormComponent implements OnInit {

  form = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    categoryId: [null, Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required, Validators.min(0)]]
  });

  categories: any[] = [];
  isEdit = false;
  id?: number;

  constructor(
    private fb: FormBuilder,
    private svc: ProductsService,
    private catSvc: CategoriesService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    // Cargar categorías
    this.catSvc.list().subscribe((c: any) => {
      this.categories = c || [];
    });

    // Detectar modo edición
    this.route.params.subscribe(p => {
      if (p['id']) {
        this.isEdit = true;
        this.id = +p['id'];

        this.svc.get(this.id).subscribe(prod => {
          if (prod) this.form.patchValue(prod);
        });
      }
    });
  }

  save() {
    const v = this.form.value as Product;

    if (this.isEdit && this.id) {
      this.svc.update(this.id, v).subscribe(() => {
        this.router.navigate(['/products']);
      });
    } else {
      this.svc.create(v).subscribe(() => {
        this.router.navigate(['/products']);
      });
    }
  }
}
