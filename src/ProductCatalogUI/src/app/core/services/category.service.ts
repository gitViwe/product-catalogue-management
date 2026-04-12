import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CategoryNode, CategoryCreateDto } from '../models/category.model';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/categories`;

  getCategories(): Observable<CategoryNode[]> {
    return this.http.get<CategoryNode[]>(this.apiUrl);
  }

  getCategoryTree(): Observable<CategoryNode[]> {
    return this.http.get<CategoryNode[]>(`${this.apiUrl}/tree`);
  }

  createCategory(category: CategoryCreateDto): Observable<CategoryNode> {
    return this.http.post<CategoryNode>(this.apiUrl, category);
  }
}
