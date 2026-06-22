import { Component, OnInit } from '@angular/core';
import { Product } from '../services/product';
import { ProductData } from '../data-type';
import { NgFor } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTrash, faEdit } from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-seller-home',
  standalone: true,
  imports: [NgFor, FontAwesomeModule, RouterLink],
  templateUrl: './seller-home.html',
  styleUrl: './seller-home.css',
})
export class SellerHome implements OnInit {
  productList: ProductData[] = [];
  productMessage: string | undefined;
  deleteIcon = faTrash;
  updateIcon = faEdit;

  constructor(
    private product: Product,
    private changeRef: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.product.productList().subscribe((result: ProductData[]) => {
      this.productList = result;
      this.changeRef.detectChanges();
    });
  }

  deleteProduct(id: ProductData['id']) {
    this.product.deleteProduct(id).subscribe(() => {
      // Remove deleted product from UI instantly
      this.productList = this.productList.filter((product) => product.id !== id);

      this.productMessage = 'Product deleted successfully';
      this.changeRef.detectChanges();

      setTimeout(() => {
        this.productMessage = undefined;
        this.changeRef.detectChanges();
      }, 3000);
    });
  }

  updateProduct(id: string) {
    console.log(id);
  }
}
