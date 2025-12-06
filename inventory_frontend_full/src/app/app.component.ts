import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <mat-toolbar color="primary">
      <span>Inventory Management</span>
      <span style="flex:1 1 auto"></span>
      <button mat-button routerLink="/dashboard">Dashboard</button>
      <button mat-button routerLink="/products">Productos</button>
      <button mat-button routerLink="/categories">Categorías</button>
    </mat-toolbar>
    <div style="padding:16px">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {}
