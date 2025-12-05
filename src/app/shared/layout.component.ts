import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gray-100">
      <!-- Navigation Bar -->
      <nav class="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
        <div class="container mx-auto px-4 py-4 flex justify-between items-center">
          <div class="text-2xl font-bold flex items-center gap-2">
            <span>📦</span> Product Manager
          </div>
          
          <div class="flex items-center gap-6">
            <a routerLink="/dashboard" routerLinkActive="underline" class="hover:opacity-80">
              📊 Dashboard
            </a>
            <a routerLink="/products" routerLinkActive="underline" class="hover:opacity-80">
              📦 Products
            </a>
            <a routerLink="/users" routerLinkActive="underline" class="hover:opacity-80">
              👥 Users
            </a>
            <button 
              (click)="logout()"
              class="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </nav>

      <!-- Main Content -->
      <main class="min-h-screen">
        <router-outlet></router-outlet>
      </main>

      <!-- Footer -->
      <footer class="bg-gray-800 text-white text-center py-4 mt-8">
        <p>Product Management System © 2024 | Built with Angular</p>
      </footer>
    </div>
  `,
  styles: []
})
export class LayoutComponent {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
