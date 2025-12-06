import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product { id?: number; name: string; description?: string; categoryId?: number; categoryName?: string; price?: number; stock?: number; }

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private base = '/api/products';
  constructor(private http: HttpClient) {}
  list(search = '', page = 0, size = 10): Observable<any> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString());
    if (search) params = params.set('search', search);
    return this.http.get<any>(this.base, { params });
  }
  get(id: number){ return this.http.get<Product>(`${this.base}/${id}`); }
  create(p: Product){ return this.http.post<Product>(this.base, p); }
  update(id: number, p: Product){ return this.http.put<Product>(`${this.base}/${id}`, p); }
  delete(id: number){ return this.http.delete<void>(`${this.base}/${id}`); }
}
