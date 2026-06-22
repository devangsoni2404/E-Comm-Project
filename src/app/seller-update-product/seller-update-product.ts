import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../services/product';
import { ProductData } from '../data-type';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-seller-update-product',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './seller-update-product.html',
  styleUrl: './seller-update-product.css',
})
export class SellerUpdateProduct {
  productData: undefined | ProductData;
  productMessage: undefined | string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private product: Product,
    private changeRef: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    let productId = this.route.snapshot.paramMap.get('id');
    console.log(productId);
    productId &&
      this.product.getProduct(productId).subscribe((data) => {
        console.log(data);
        this.productData = data;
        this.changeRef.detectChanges();
      });
  }

  submit(data: ProductData) {
    console.log(data);

    if (this.productData) {
      data.id = this.productData.id;
    }

    this.product.updateProduct(data).subscribe((result) => {
      this.productMessage = 'Product has updated';
      this.changeRef.detectChanges();

      setTimeout(() => {
        this.productMessage = undefined;
        this.router.navigate(['seller-home']);
      }, 3000);
    });
  }
}
