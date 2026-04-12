import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { CategoryNode } from '../../core/models/category.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="header-actions">
      <h2>Product Catalog</h2>
      <a routerLink="/products/new" class="btn btn-primary">+ New Product</a>
    </div>

    <div class="filter-container" style="margin-bottom: 20px;">
      <label for="categoryFilter">Filter by Category: </label>
      <select id="categoryFilter" (change)="onCategoryChange($event)">
        <option value="">All Categories</option>

        @for (cat of categories(); track cat.id) {
          <option [value]="cat.id">{{ cat.name }}</option>
        }
      </select>
    </div>

    <div class="search-bar">
      <input type="text" [(ngModel)]="searchTerm" placeholder="Search by name or description..." (keyup.enter)="loadProducts()">
      <button class="btn btn-secondary" (click)="loadProducts()">Search</button>
    </div>

    <div class="table-container">
      <table class="table">
        <thead>
          <tr>
            <th>SKU</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (product of products(); track product.id) {
            <tr>
              <td><span class="badge">{{ product.sku }}</span></td>
              <td><strong>{{ product.name }}</strong></td>
              <td class="text-muted">{{ product.categoryPath || 'Uncategorized' }}</td>
              <td>\${{ product.price.toFixed(2) }}</td>
              <td>
                <span [class.text-danger]="product.stockQuantity === 0">{{ product.stockQuantity }}</span>
              </td>
              <td class="actions">
                <a [routerLink]="['/products/edit', product.id]" class="btn btn-sm btn-outline">Edit</a>
                <button (click)="deleteProduct(product.id)" class="btn btn-sm btn-danger">Delete</button>
              </td>
            </tr>
          } @empty {
            <tr><td colspan="6" class="text-center py-2">No products found.</td></tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .header-actions { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    h2 { margin: 0; color: #2c3e50; }
    .search-bar { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; }
    .search-bar input { flex: 1; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }
    .table-container { background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); overflow: hidden; }
    .table { width: 100%; border-collapse: collapse; text-align: left; }
    .table th, .table td { padding: 1rem; border-bottom: 1px solid #eee; }
    .table th { background-color: #f8f9fa; font-weight: 600; color: #495057; }
    .table tbody tr:hover { background-color: #f8f9fa; }
    .badge { background: #e9ecef; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.85em; font-family: monospace; }
    .text-muted { color: #6c757d; font-size: 0.9em; }
    .text-danger { color: #dc3545; font-weight: bold; }
    .text-center { text-align: center; }
    .py-2 { padding-top: 2rem; padding-bottom: 2rem; }
    .actions { display: flex; gap: 0.5rem; }
    .btn { padding: 0.5rem 1rem; border: none; border-radius: 4px; cursor: pointer; text-decoration: none; display: inline-block; font-size: 0.9rem;}
    .btn-sm { padding: 0.25rem 0.5rem; font-size: 0.8rem; }
    .btn-primary { background-color: #3498db; color: white; }
    .btn-primary:hover { background-color: #2980b9; }
    .btn-secondary { background-color: #95a5a6; color: white; }
    .btn-outline { background-color: transparent; border: 1px solid #3498db; color: #3498db; }
    .btn-outline:hover { background-color: #3498db; color: white; }
    .btn-danger { background-color: #e74c3c; color: white; }
    .btn-danger:hover { background-color: #c0392b; }
  `]
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  searchTerm = '';
  categories = signal<CategoryNode[]>([]);
  selectedCategoryId = signal<number | undefined>(undefined);

  ngOnInit() {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts() {
    this.productService.getProducts(1, 50, this.searchTerm, this.selectedCategoryId()).subscribe({
      next: (result) => this.products.set(result.items),
      error: (err) => console.error('Failed to load products', err)
    });
  }

  loadCategories() {
    this.productService.getCategories().subscribe(data => this.categories.set(data));
  }

  onCategoryChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedCategoryId.set(value ? Number(value) : undefined);
    this.loadProducts(); // Refresh list with filter
  }

  deleteProduct(id: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => this.loadProducts(),
        error: (err) => alert('Failed to delete product')
      });
    }
  }
}
