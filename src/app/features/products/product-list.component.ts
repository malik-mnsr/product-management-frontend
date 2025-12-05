import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService, Product } from '@core/services/product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
        <div class="lg:col-span-3">
          <h1 class="text-3xl font-bold text-gray-800 mb-2">📦 Product Management</h1>
          <p class="text-gray-600">Manage and view all products in the system</p>
        </div>
        <div class="flex gap-2">
          <input 
            type="number" 
            [(ngModel)]="searchPrice"
            placeholder="Min price"
            (change)="searchExpensive()"
            class="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
          />
          <button 
            (click)="searchExpensive()"
            class="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
          >
            💰 Search
          </button>
          <button 
            (click)="openCreateModal()"
            class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            ➕ Add Product
          </button>
        </div>
      </div>

      <p *ngIf="loading" class="text-center text-gray-600">⏳ Loading products...</p>

      <div *ngIf="!loading && products.length === 0" class="text-center py-8">
        <p class="text-gray-600">📭 No products found</p>
      </div>

      <div *ngIf="!loading && products.length > 0" class="overflow-x-auto bg-white rounded-lg shadow">
        <table class="w-full">
          <thead class="bg-gray-100">
            <tr>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">ID</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">Price</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">Expiration Date</th>
              <th class="px-6 py-3 text-center text-sm font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let product of products" class="border-t hover:bg-gray-50">
              <td class="px-6 py-3 text-sm text-gray-900">{{ product.id }}</td>
              <td class="px-6 py-3 text-sm text-gray-900">{{ product.name }}</td>
              <td class="px-6 py-3 text-sm text-yellow-600 font-semibold">\${{ product.price.toFixed(2) }}</td>
              <td class="px-6 py-3 text-sm text-gray-900">{{ product.expirationDate }}</td>
              <td class="px-6 py-3 text-center space-x-2">
                <button 
                  (click)="editProduct(product)"
                  class="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                >
                  ✏️  Edit
                </button>
                <button 
                  (click)="deleteProduct(product.id)"
                  class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                >
                  🗑️  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Modal for creating/editing -->
      <div *ngIf="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div class="bg-white rounded-lg p-8 w-full max-w-md">
          <h2 class="text-2xl font-bold mb-4">{{ editingProduct ? '✏️  Edit Product' : '➕ Add Product' }}</h2>
          
          <form [formGroup]="productForm" (ngSubmit)="saveProduct()" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
              <input 
                type="text" 
                formControlName="name"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Price (\$)</label>
              <input 
                type="number" 
                step="0.01"
                formControlName="price"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Expiration Date (YYYY-MM-DD)</label>
              <input 
                type="text" 
                formControlName="expirationDate"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div class="flex gap-2 justify-end">
              <button 
                type="button"
                (click)="closeModal()"
                class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button 
                type="submit"
                [disabled]="productForm.invalid"
                class="px-4 py-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-lg"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>

      <p *ngIf="error" class="mt-4 text-red-500 bg-red-50 p-3 rounded">{{ error }}</p>
    </div>
  `,
  styles: []
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  error = '';
  showModal = false;
  editingProduct: Product | null = null;
  productForm!: FormGroup;
  searchPrice = 0;

  constructor(
    private productService: ProductService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.initForm();
  }

  ngOnInit() {
    this.loadProducts();
  }

  initForm() {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      expirationDate: ['', Validators.required]
    });
  }

  loadProducts() {
    this.loading = true;
    this.error = '';
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Failed to load products';
        console.error(err);
      }
    });
  }

  openCreateModal() {
    this.editingProduct = null;
    this.productForm.reset();
    this.showModal = true;
  }

  editProduct(product: Product) {
    this.editingProduct = product;
    this.productForm.patchValue({
      name: product.name,
      price: product.price,
      expirationDate: product.expirationDate
    });
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.editingProduct = null;
    this.productForm.reset();
  }

  saveProduct() {
    if (this.productForm.invalid) return;

    const formValue = this.productForm.value;
    
    if (this.editingProduct) {
      this.productService.updateProduct(this.editingProduct.id, formValue).subscribe({
        next: () => {
          this.loadProducts();
          this.closeModal();
        },
        error: (err) => {
          this.error = 'Failed to update product';
          console.error(err);
        }
      });
    } else {
      this.productService.createProduct(formValue).subscribe({
        next: () => {
          this.loadProducts();
          this.closeModal();
        },
        error: (err) => {
          this.error = 'Failed to create product';
          console.error(err);
        }
      });
    }
  }

  deleteProduct(id: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProducts();
        },
        error: (err) => {
          this.error = 'Failed to delete product';
          console.error(err);
        }
      });
    }
  }

  searchExpensive() {
    if (this.searchPrice <= 0) {
      this.loadProducts();
      return;
    }

    this.loading = true;
    this.productService.getExpensiveProducts(this.searchPrice).subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Failed to search products';
        console.error(err);
      }
    });
  }
}
