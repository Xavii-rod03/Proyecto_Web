import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  template: `
    <mat-card>
      <mat-card-title>Dashboard</mat-card-title>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <mat-card style="min-width:200px; padding:12px"><h3>Total productos</h3><div style="font-size:24px">{{data?.totalProducts || 0}}</div></mat-card>
        <mat-card style="min-width:200px; padding:12px"><h3>Total categorías</h3><div style="font-size:24px">{{data?.totalCategories || 0}}</div></mat-card>
        <mat-card style="min-width:200px; padding:12px"><h3>Productos bajo stock</h3><div *ngFor="let p of data?.lowStockProducts">{{p.name}} ({{p.stock}})</div></mat-card>
      </div>
    </mat-card>
  `
})
export class DashboardComponent implements OnInit {
  data: any = null;
  constructor(private http: HttpClient){}
  ngOnInit(){ this.http.get('/api/dashboard').subscribe(d=> this.data = d, ()=> this.data = { totalProducts:0, totalCategories:0, lowStockProducts:[] } ); }
}
