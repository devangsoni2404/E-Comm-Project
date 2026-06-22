import { Component, OnInit } from '@angular/core';
import { Product } from '../services/product';
import { ProductData } from '../data-type';
import { FormsModule, NgForm } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-seller-add-product',
  standalone: true,
  imports: [FormsModule,NgIf],
  templateUrl: './seller-add-product.html',
  styleUrls: ['./seller-add-product.css'],
})
export class SellerAddProduct implements OnInit {

  addProductMessage: string | undefined;

  constructor(private product: Product) {}

  ngOnInit(): void {}

  submit(data: ProductData, form: NgForm) {

    this.product.addProduct(data).subscribe((result) => {
      console.warn(result);

      if (result) {
        this.addProductMessage = 'Product is added successfully';

        form.reset();

        setTimeout(() => {
          this.addProductMessage = undefined;
        }, 3000);
      }
    });

  }
}