import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService, Product } from '../../services/product.service.js';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  searchText = '';

  constructor(
    private productService: ProductService,
    private router: Router,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (error) => {
        this.toastr.error('Erreur lors du chargement des produits');
        this.loading = false;
      }
    });
  }

  viewProduct(id: number): void {
    this.router.navigate([`/products/view/${id}`]);
  }

  editProduct(id: number): void {
    this.router.navigate([`/products/edit/${id}`]);
  }

  deleteProduct(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.toastr.success('Produit supprimé avec succès');
          this.loadProducts();
        },
        error: (error) => {
          this.toastr.error('Erreur lors de la suppression');
        }
      });
    }
  }

  addProduct(): void {
    this.router.navigate(['/products/add']);
  }

  get filteredProducts(): Product[] {
    if (!this.searchText) {
      return this.products;
    }
    return this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}