import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CategoryService } from '../../core/services/category.service';
import { CategoryNode } from '../../core/models/category.model';
import { ProductUpdateDto } from '../../core/models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="form-container">
      <div class="form-header">
        <h2>{{ isEditMode ? 'Edit Product' : 'Create New Product' }}</h2>
        <a routerLink="/products" class="back-link">← Back to List</a>
      </div>

      <form [formGroup]="productForm" (ngSubmit)="onSubmit()">
        <div class="form-grid">
          <div class="form-group">
            <label for="name">Product Name *</label>
            <input id="name" type="text" formControlName="name" [class.is-invalid]="isInvalid('name')">
            <div class="error" *ngIf="isInvalid('name')">Name must be at least 3 characters.</div>
          </div>

          <div class="form-group">
            <label for="sku">SKU *</label>
            <input id="sku" type="text" formControlName="sku" [class.is-invalid]="isInvalid('sku')">
            <div class="error" *ngIf="isInvalid('sku')">SKU is required.</div>
          </div>

          <div class="form-group full-width">
            <label for="description">Description</label>
            <textarea id="description" formControlName="description" rows="3"></textarea>
          </div>

          <div class="form-group">
            <label for="price">Price ($) *</label>
            <input id="price" type="number" step="0.01" formControlName="price" [class.is-invalid]="isInvalid('price')">
            <div class="error" *ngIf="isInvalid('price')">Price must be greater than 0.</div>
          </div>

          <div class="form-group">
            <label for="stockQuantity">Stock Quantity *</label>
            <input id="stockQuantity" type="number" formControlName="stockQuantity" [class.is-invalid]="isInvalid('stockQuantity')">
            <div class="error" *ngIf="isInvalid('stockQuantity')">Stock cannot be negative.</div>
          </div>

          <div class="form-group full-width">
            <label for="categoryId">Category *</label>
            <select id="categoryId" formControlName="categoryId" [class.is-invalid]="isInvalid('categoryId')">
              <option value="" disabled>Select a category...</option>
              @for (category of categories; track category.id) {
                <option [value]="category.id">{{ category.name }}</option>
              }
            </select>
            <div class="error" *ngIf="isInvalid('categoryId')">Category is required.</div>
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" [disabled]="productForm.invalid || isSubmitting">
            {{ isSubmitting ? 'Saving...' : 'Save Product' }}
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .form-container { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); max-width: 800px; margin: 0 auto; }
    .form-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 2rem; border-bottom: 1px solid #eee; padding-bottom: 1rem; }
    .form-header h2 { margin: 0; color: #2c3e50; }
    .back-link { color: #7f8c8d; text-decoration: none; font-size: 0.9rem; }
    .back-link:hover { color: #34495e; text-decoration: underline; }

    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    .full-width { grid-column: 1 / -1; }
    .form-group { display: flex; flex-direction: column; }
    .form-group label { margin-bottom: 0.5rem; font-weight: 600; color: #495057; font-size: 0.9rem; }
    .form-group input, .form-group textarea, .form-group select {
      padding: 0.75rem; border: 1px solid #ced4da; border-radius: 4px; font-family: inherit; font-size: 1rem;
    }
    .form-group input:focus, .form-group textarea:focus, .form-group select:focus { outline: none; border-color: #3498db; box-shadow: 0 0 0 2px rgba(52,152,219,0.2); }
    .is-invalid { border-color: #e74c3c !important; }
    .error { color: #e74c3c; font-size: 0.8rem; margin-top: 0.25rem; }

    .form-actions { margin-top: 2rem; display: flex; justify-content: flex-end; }
    .btn { padding: 0.75rem 1.5rem; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; font-size: 1rem; }
    .btn-primary { background-color: #3498db; color: white; }
    .btn-primary:hover:not(:disabled) { background-color: #2980b9; }
    .btn-primary:disabled { background-color: #bdc3c7; cursor: not-allowed; }
  `]
})
export class ProductFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  productForm!: FormGroup;
  categories: CategoryNode[] = [];
  productId?: number;
  isEditMode = false;
  isSubmitting = false;

  ngOnInit() {
    this.initForm();
    this.loadCategories();

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.productId = +id;
        this.isEditMode = true;
        this.loadProduct(this.productId);
      }
    });
  }

  initForm() {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      sku: ['', [Validators.required]],
      description: [''],
      price: [0, [Validators.required, Validators.min(0.01)]],
      stockQuantity: [0, [Validators.required, Validators.min(0)]],
      categoryId: ['', [Validators.required]]
    });
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (cats) => this.categories = cats,
      error: (err) => console.error('Failed to load categories', err)
    });
  }

  loadProduct(id: number) {
    this.productService.getProduct(id).subscribe({
      next: (product) => {
        this.productForm.patchValue({
          name: product.name,
          sku: product.sku,
          description: product.description,
          price: product.price,
          stockQuantity: product.stockQuantity,
          categoryId: product.categoryId
        });
      },
      error: (err) => {
        alert('Product not found');
        this.router.navigate(['/products']);
      }
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.productForm.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  onSubmit() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const formValue = this.productForm.value;

    if (this.isEditMode && this.productId) {
      const updateDto: ProductUpdateDto = { id: this.productId, ...formValue, categoryId: +formValue.categoryId };
      this.productService.updateProduct(this.productId, updateDto).subscribe({
        next: () => this.router.navigate(['/products']),
        error: (err) => { alert(err.error || 'Failed to update'); this.isSubmitting = false; }
      });
    } else {
      formValue.categoryId = +formValue.categoryId;
      this.productService.createProduct(formValue).subscribe({
        next: () => this.router.navigate(['/products']),
        error: (err) => { alert(err.error || 'Failed to create'); this.isSubmitting = false; }
      });
    }
  }
}
