import { Component, OnInit, ViewChild } from '@angular/core';
import { ProductsService, Product } from '../../../core/services/products.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products-list',
  template: `
    <mat-card>
      <mat-card-title>Productos</mat-card-title>
      <div style="display:flex; gap:8px; margin-bottom:8px;">
        <mat-form-field appearance="outline"><input matInput placeholder="Buscar" (keyup)="applyFilter($any($event.target).value)"></mat-form-field>
        <span style="flex:1 1 auto"></span>
        <button mat-flat-button color="primary" (click)="create()">Crear</button>
      </div>
      <table mat-table [dataSource]="dataSource" matSort class="mat-elevation-z8">
        <ng-container matColumnDef="name"><th mat-header-cell *matHeaderCellDef mat-sort-header>Nombre</th><td mat-cell *matCellDef="let row">{{row.name}}</td></ng-container>
        <ng-container matColumnDef="categoryName"><th mat-header-cell *matHeaderCellDef>Categoria</th><td mat-cell *matCellDef="let row">{{row.categoryName}}</td></ng-container>
        <ng-container matColumnDef="price"><th mat-header-cell *matHeaderCellDef mat-sort-header>Precio</th><td mat-cell *matCellDef="let row">{{row.price | currency}}</td></ng-container>
        <ng-container matColumnDef="stock"><th mat-header-cell *matHeaderCellDef mat-sort-header>Stock</th><td mat-cell *matCellDef="let row">{{row.stock}}</td></ng-container>
        <ng-container matColumnDef="actions"><th mat-header-cell *matHeaderCellDef>Acciones</th><td mat-cell *matCellDef="let row"><button mat-button color="primary" (click)="edit(row.id)">Editar</button><button mat-button color="warn" (click)="remove(row.id)">Eliminar</button></td></ng-container>
        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
      </table>
      <mat-paginator [length]="total" [pageSize]="10"></mat-paginator>
    </mat-card>
  `
})
export class ProductsListComponent implements OnInit {
  displayedColumns = ['name','categoryName','price','stock','actions'];
  dataSource = new MatTableDataSource<Product>([]);
  total = 0;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private svc: ProductsService, private router: Router){}

  ngOnInit(){ this.load(); }

  load(search = '', page = 0, size = 10){
    this.svc.list(search, page, size).subscribe(res=>{
      this.dataSource.data = res.content || res;
      this.total = res.totalElements || this.dataSource.data.length;
    });
  }

  applyFilter(value: string){ this.load(value); }
  create(){ this.router.navigate(['/products/create']); }
  edit(id?: number){ if(id) this.router.navigate(['/products/edit', id]); }
  remove(id?: number){ if(!id) return; this.svc.delete(id).subscribe(()=> this.load()); }
}
