import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Category { id?: number; name: string; description?: string; }

@Injectable({ providedIn: 'root' })
export class CategoriesService {
  private base = '/api/categories';
  constructor(private http: HttpClient) {}
  list(){ return this.http.get<Category[]>(this.base); }
  get(id: number){ return this.http.get<Category>(`${this.base}/${id}`); }
  create(c: Category){ return this.http.post<Category>(this.base, c); }
  update(id: number, c: Category){ return this.http.put<Category>(`${this.base}/${id}`, c); }
  delete(id: number){ return this.http.delete<void>(`${this.base}/${id}`); }
}
