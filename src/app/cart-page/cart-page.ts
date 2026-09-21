import { ChangeDetectorRef, Component } from '@angular/core';
import { Product } from '../services/product';
import { Router } from '@angular/router';
import { CardData, PriceSummary } from '../data-type';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-cart-page',
  imports: [NgFor],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css',
})
export class CartPage {
  cartData: CardData[] | undefined;
  priceSummary: PriceSummary = {
    price: 0,
    discount: 0,
    tax: 0,
    delivery: 0,
    total: 0,
  };
  constructor(
    private product: Product,
    private router: Router,
    private changeRef: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadDetails();
  }

  removeToCart(cartId: number | string | undefined) {
    if (cartId === undefined || !this.cartData) {
      return;
    }

    this.product.removeToCart(cartId).subscribe(() => {
      this.loadDetails();
    });
  }

  loadDetails() {
    this.product.currentCart().subscribe((result) => {
      this.cartData = result;
      console.warn(this.cartData);
      let price = 0;
      result.forEach((item) => {
        if (item.quantity) {
          price = price + +item.price * +item.quantity;
        }
      });
      this.priceSummary.price = price;
      this.priceSummary.discount = price / 10;
      this.priceSummary.tax = price / 10;
      this.priceSummary.delivery = 100;
      this.priceSummary.total = price + price / 10 + 100 - price / 10;

      this.changeRef.markForCheck();

      if (!this.cartData?.length) {
        this.router.navigate(['/']);
      }
    });
  }

  checkout() {
    this.router.navigate(['/checkout']);
  }
}
