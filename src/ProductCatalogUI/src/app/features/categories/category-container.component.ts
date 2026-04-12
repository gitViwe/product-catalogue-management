import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../core/services/category.service';
import { CategoryNode } from '../../core/models/category.model';
import { CategoryTreeComponent } from './category-tree.component';

@Component({
  selector: 'app-category-container',
  standalone: true,
  imports: [CommonModule, FormsModule, CategoryTreeComponent],
  template: `
    <div class="container">
      <div class="creation-box">
        <h3>{{ parentId ? 'Adding Sub-category' : 'Add Root Category' }}</h3>
        <div class="input-group">
          <input type="text" [(ngModel)]="newName" placeholder="Category Name...">
          <button (click)="create()" [disabled]="!newName">Save</button>
          @if (parentId) {
            <button (click)="parentId = null" class="btn-cancel">Cancel Sub-category</button>
          }
        </div>
      </div>

      <div class="tree-viewer">
        <h3>Category Hierarchy</h3>
        <app-category-tree [nodes]="rootNodes()" (addRequested)="setParent($event)" />
      </div>
    </div>
  `,
  styles: [`
    .container { display: grid; grid-template-columns: 300px 1fr; gap: 30px; padding: 20px; }
    .creation-box { background: #f4f7f6; padding: 15px; border-radius: 8px; border: 1px solid #e0e0e0; }
    .input-group { display: flex; flex-direction: column; gap: 10px; }
    input { padding: 8px; border: 1px solid #ccc; border-radius: 4px; }
    button { padding: 8px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; }
    .btn-cancel { background: #6c757d; }
  `]
})
export class CategoryContainerComponent implements OnInit {
  private catService = inject(CategoryService);

  rootNodes = signal<CategoryNode[]>([]);
  newName = '';
  parentId: number | null = null;

  ngOnInit() {
    this.load();
  }

  load() {
    this.catService.getCategoryTree().subscribe(data => this.rootNodes.set(data));
  }

  setParent(id: number) {
    this.parentId = id;
    // Focus the input if needed
  }

  create() {
    this.catService.createCategory({
      name: this.newName,
      parentCategoryId: this.parentId
    }).subscribe(() => {
      this.newName = '';
      this.parentId = null;
      this.load(); // Refresh the tree
    });
  }
}
