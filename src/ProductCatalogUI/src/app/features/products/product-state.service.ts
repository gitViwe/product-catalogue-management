import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { Product, PagedResult } from '../../core/models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductStateService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5074/api/products';

  // (RxJS)
  private products$ = new BehaviorSubject<PagedResult<Product> | null>(null);

  // UI to bind to data without manual subscriptions
  public products = signal<PagedResult<Product> | null>(null);
  public loading = signal<boolean>(false);

  loadProducts(page = 1, pageSize = 10, name?: string, categoryId?: number) {
    this.loading.set(true);

    let params = `?page=${page}&pageSize=${pageSize}`;
    if (name) params += `&name=${encodeURIComponent(name)}`;
    if (categoryId) params += `&categoryId=${categoryId}`;

    this.http.get<PagedResult<Product>>(this.apiUrl + params).subscribe({
      next: (result) => {
        this.products.set(result);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  getProductById(id: number) {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  createProduct(product: any) {
    return this.http.post<Product>(this.apiUrl, product).pipe(
      tap(() => this.loadProducts()) // Refresh the list after creation
    );
  }

  updateProduct(id: number, product: any) {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, product).pipe(
      tap(() => this.loadProducts()) // Refresh the list after update
    );
  }

  deleteProduct(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
      this.loadProducts();
    });
  }
}
