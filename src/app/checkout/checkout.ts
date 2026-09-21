import { ChangeDetectorRef, Component } from '@angular/core';
import { Product } from '../services/product';
import { Router } from '@angular/router';
import { CardData, Order } from '../data-type';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-checkout',
  imports: [FormsModule, NgIf],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
 totalPrice: number | undefined;
  cartData: CardData[] | undefined;
  orderMsg: string | undefined;
  constructor(private product: Product, private router: Router,private changeRef:ChangeDetectorRef) { }

  ngOnInit(): void {
    this.product.currentCart().subscribe((result) => {

      let price = 0;
      this.cartData = result;
      result.forEach((item) => {
        if (item.quantity) {
          price = price + (+item.price * +item.quantity)
        }
      })
      this.totalPrice = price + (price / 10) + 100 - (price / 10);
      this.changeRef.detectChanges();

      console.warn(this.totalPrice);

    })

  }
  orderNow(data: { email: string, address: string, contact: string }) {
    let user = localStorage.getItem('user');
    let userId = user && JSON.parse(user).id;
    if (this.totalPrice) {
      let orderData: Order = {
        ...data,
        totalPrice: this.totalPrice,
        userId,
        id: undefined
      }

      this.cartData?.forEach((item) => {
        setTimeout(() => {
          item.id && this.product.deleteCartItems(item.id);
        }, 700)
      })

      this.product.orderNow(orderData).subscribe((result) => {
        if (result) {
          this.orderMsg = "Order has been placed";
          setTimeout(() => {
            this.orderMsg = undefined;
            this.router.navigate(['/my-orders'])
          }, 4000);

        }

      })
    }

  }
}
