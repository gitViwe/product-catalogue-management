import { Component, signal, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryNode } from '../../core/models/category.model';

@Component({
  selector: 'app-category-tree',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ul class="tree-branch">
      @for (node of nodes(); track node.key) {
        <li>
          <div class="node-row">
            <span class="node-label" (click)="toggle(node.key)">
              {{ node.items && node.items.length > 0 ? (isExpanded(node.key) ? '▼ ' : '▶ ') : '• ' }}
              {{ node.label }}
            </span>
            <button class="btn-add-sm" (click)="addRequested.emit(node.key)">+</button>
          </div>

          @if (node.items && node.items.length > 0 && isExpanded(node.key)) {
            <app-category-tree [nodes]="node.items" (addRequested)="addRequested.emit($event)" />
          }
        </li>
      }
    </ul>
  `,
  styles: [`
    .tree-branch { list-style: none; padding-left: 20px; font-family: sans-serif; }
    .node-row { display: flex; align-items: center; gap: 10px; padding: 4px 0; }
    .node-label { cursor: pointer; }
    .node-label:hover { color: #007bff; }
    .btn-add-sm {
      padding: 0 5px; font-size: 12px; cursor: pointer;
      border: 1px solid #ddd; background: #f8f9fa; border-radius: 3px;
    }
    .btn-add-sm:hover { background: #e2e6ea; }
  `]
})
export class CategoryTreeComponent {
  nodes = input<CategoryNode[]>([]);
  addRequested = output<number>(); // Emits the Parent ID to the container

  private expandedNodes = signal<Set<number>>(new Set());

  isExpanded(key: number): boolean {
    return this.expandedNodes().has(key);
  }

  toggle(key: number) {
    const current = new Set(this.expandedNodes());
    if (current.has(key)) current.delete(key);
    else current.add(key);
    this.expandedNodes.set(current);
  }
}
