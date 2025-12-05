import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-800 mb-2">🎯 Dashboard</h1>
        <p class="text-gray-600">Welcome to the Product Management System</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <!-- Quick Stats -->
        <div class="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <div class="text-blue-500 text-3xl mb-2">📦</div>
          <h3 class="text-lg font-semibold text-gray-800">Products</h3>
          <p class="text-gray-600">Manage your product inventory</p>
          <button 
            (click)="navigate('/products')"
            class="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded w-full"
          >
            View Products
          </button>
        </div>

        <!-- Users Card -->
        <div class="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <div class="text-purple-500 text-3xl mb-2">👥</div>
          <h3 class="text-lg font-semibold text-gray-800">Users</h3>
          <p class="text-gray-600">Manage system users</p>
          <button 
            (click)="navigate('/users')"
            class="mt-4 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded w-full"
          >
            Manage Users
          </button>
        </div>

        <!-- Reports Card -->
        <div class="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <div class="text-green-500 text-3xl mb-2">📊</div>
          <h3 class="text-lg font-semibold text-gray-800">Reports</h3>
          <p class="text-gray-600">View system analytics</p>
          <button 
            disabled
            class="mt-4 bg-gray-400 text-white px-4 py-2 rounded w-full cursor-not-allowed"
          >
            Coming Soon
          </button>
        </div>

        <!-- Settings Card -->
        <div class="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <div class="text-red-500 text-3xl mb-2">⚙️</div>
          <h3 class="text-lg font-semibold text-gray-800">Settings</h3>
          <p class="text-gray-600">System configuration</p>
          <button 
            disabled
            class="mt-4 bg-gray-400 text-white px-4 py-2 rounded w-full cursor-not-allowed"
          >
            Coming Soon
          </button>
        </div>
      </div>

      <!-- Quick Info -->
      <div class="mt-12 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-8">
        <h2 class="text-2xl font-bold mb-4">ℹ️  Quick Guide</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 class="font-semibold mb-2">Products Management</h3>
            <ul class="text-sm space-y-1">
              <li>✓ View all products in the inventory</li>
              <li>✓ Create new products</li>
              <li>✓ Edit existing products</li>
              <li>✓ Delete products</li>
              <li>✓ Search for expensive products</li>
            </ul>
          </div>
          <div>
            <h3 class="font-semibold mb-2">Users Management</h3>
            <ul class="text-sm space-y-1">
              <li>✓ View all system users</li>
              <li>✓ Create new user accounts</li>
              <li>✓ Edit user information</li>
              <li>✓ Delete user accounts</li>
              <li>✓ Generate user behavior profiles</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class DashboardComponent {
  constructor(private router: Router) {}

  navigate(route: string) {
    this.router.navigate([route]);
  }
}
