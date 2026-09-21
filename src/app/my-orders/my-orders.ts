import { ChangeDetectorRef, Component } from '@angular/core';
import { Order } from '../data-type';
import { Product } from '../services/product';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-my-orders',
  imports: [NgFor, NgIf],
  templateUrl: './my-orders.html',
  styleUrl: './my-orders.css',
})
export class MyOrders {
  orderData: Order[] | undefined;
  constructor(private product: Product,private changeRef:ChangeDetectorRef) {}

  ngOnInit(): void {
    this.getOrderList();
  }
  cancelOrder(orderId: number | string | undefined) {
    orderId &&
      this.product.cancelOrder(orderId).subscribe((result) => {
        if (result) {
          this.getOrderList();
        }
      });
  }
  getOrderList() {
    this.product.orderList().subscribe((result) => {
      this.orderData = result;
      this.changeRef.detectChanges();
      console.log(result)
    });
  }
}
