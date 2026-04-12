import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="nav-brand">Product Catalog Admin</div>
      <div class="nav-links">
        <a routerLink="/products" routerLinkActive="active-link">Products</a>
        <a routerLink="/categories" routerLinkActive="active-link">Categories</a>
      </div>
    </nav>
    <main class="container">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    :host { display: block; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
    .navbar {
      background-color: #2c3e50; padding: 1rem 2rem; color: white;
      display: flex; justify-content: space-between; align-items: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .nav-brand { font-size: 1.25rem; font-weight: bold; }
    .nav-links a {
      color: #ecf0f1; text-decoration: none; margin-left: 1.5rem;
      padding: 0.5rem 1rem; border-radius: 4px; transition: background 0.3s;
    }
    .nav-links a:hover { background-color: #34495e; }
    .active-link { background-color: #3498db !important; color: white; font-weight: bold; }
    .container { padding: 2rem; max-width: 1200px; margin: 0 auto; }
  `]
})
export class AppComponent {}
