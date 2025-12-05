import { Component } from '@angular/core';
import { ProductService, Product } from '../../services/product.service.js';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-expensive-products',
  templateUrl: './expensive-products.component.html',
  styleUrls: ['./expensive-products.component.scss']
})
export class ExpensiveProductsComponent {
  products: Product[] = [];
  loading = false;
  priceThreshold = 0;
  searched = false;

  constructor(
    private productService: ProductService,
    private toastr: ToastrService
  ) { }

  searchExpensiveProducts(): void {
    if (this.priceThreshold < 0) {
      this.toastr.error('Le prix doit être positif');
      return;
    }

    this.loading = true;
    this.searched = true;

    this.productService.getExpensiveProducts(this.priceThreshold).subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
        if (data.length === 0) {
          this.toastr.info('Aucun produit trouvé à ce prix');
        }
      },
      error: (error) => {
        this.toastr.error('Erreur lors de la recherche');
        this.loading = false;
      }
    });
  }
}