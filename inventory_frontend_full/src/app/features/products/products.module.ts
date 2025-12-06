import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsListComponent } from './products-list/products-list.component';
import { ProductsFormComponent } from './products-form/products-form.component';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../../shared/material.module';

@NgModule({
  declarations: [ProductsListComponent, ProductsFormComponent],
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, RouterModule.forChild([
    { path: '', component: ProductsListComponent },
    { path: 'create', component: ProductsFormComponent },
    { path: 'edit/:id', component: ProductsFormComponent }
  ])]
})
export class ProductsModule {}
