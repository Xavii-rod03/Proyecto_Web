import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { CategoriesService, Category } from '../../../core/services/categories.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-categories-form',
  template: `
    <mat-card>
      <mat-card-title>
        {{ isEdit ? 'Editar' : 'Crear' }} Categoría
      </mat-card-title>

      <form [formGroup]="form" (ngSubmit)="save()">

        <mat-form-field appearance="outline">
          <mat-label>Nombre</mat-label>
          <input matInput formControlName="name">
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Descripción</mat-label>
          <input matInput formControlName="description">
        </mat-form-field>

        <div style="margin-top: 12px;">
          <button mat-flat-button color="primary"
                  type="submit"
                  [disabled]="form.invalid">
            {{ isEdit ? 'Actualizar' : 'Crear' }}
          </button>
        </div>

      </form>
    </mat-card>
  `
})
export class CategoriesFormComponent implements OnInit {

  form = this.fb.group({
    name: ['', Validators.required],
    description: ['']
  });

  isEdit = false;
  id?: number;

  constructor(
    private fb: FormBuilder,
    private svc: CategoriesService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(p => {
      if (p['id']) {
        this.isEdit = true;
        this.id = +p['id'];

        this.svc.get(this.id).subscribe(cat => {
          if (cat) {
            this.form.patchValue(cat);
          }
        });
      }
    });
  }

  save() {
    const v = this.form.value as Category;

    if (this.isEdit && this.id) {
      this.svc.update(this.id, v).subscribe(() => {
        this.router.navigate(['/categories']);
      });
    } else {
      this.svc.create(v).subscribe(() => {
        this.router.navigate(['/categories']);
      });
    }
  }
}
