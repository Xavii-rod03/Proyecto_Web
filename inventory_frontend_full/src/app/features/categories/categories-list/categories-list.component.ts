import { Component, OnInit } from '@angular/core';
import { CategoriesService } from '../../../core/services/categories.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-categories-list',
  template: `
    <mat-card>
      <mat-card-title>Categorías</mat-card-title>
      <div style="display:flex; gap:8px; margin-bottom:8px;">
        <span style="flex:1 1 auto"></span>
        <button mat-flat-button color="primary" (click)="create()">Crear</button>
      </div>
      <mat-list>
        <mat-list-item *ngFor="let c of categories">{{c.name}} <span style="flex:1 1 auto"></span> <button mat-button (click)="edit(c.id)">Editar</button> <button mat-button color="warn" (click)="remove(c.id)">Eliminar</button></mat-list-item>
      </mat-list>
    </mat-card>
  `
})
export class CategoriesListComponent implements OnInit {
  categories: any[] = [];
  constructor(private svc: CategoriesService, private router: Router){}
  ngOnInit(){ this.load(); }
  load(){ this.svc.list().subscribe((c:any)=> this.categories = c || []); }
  create(){ this.router.navigate(['/categories/create']); }
  edit(id?: number){ if(id) this.router.navigate(['/categories/edit', id]); }
  remove(id?: number){ if(!id) return; this.svc.delete(id).subscribe(()=> this.load()); }
}
