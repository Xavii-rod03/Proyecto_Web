import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoriesListComponent } from './categories-list/categories-list.component';
import { CategoriesFormComponent } from './categories-form/categories-form.component';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../../shared/material.module';

@NgModule({
  declarations: [CategoriesListComponent, CategoriesFormComponent],
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, RouterModule.forChild([
    { path: '', component: CategoriesListComponent },
    { path: 'create', component: CategoriesFormComponent },
    { path: 'edit/:id', component: CategoriesFormComponent }
  ])]
})
export class CategoriesModule {}
