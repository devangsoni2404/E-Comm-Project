import { EventEmitter, Injectable } from '@angular/core';
import { CardData, Order, ProductData } from '../data-type';
import { HttpClient } from '@angular/common/http';
import { HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class Product {
  private readonly baseUrl = 'http://localhost:3000';
  private popularProducts$?: Observable<ProductData[]>;
  private trendyProducts$?: Observable<ProductData[]>;
  cartData = new EventEmitter<ProductData[]>();

  constructor(private http: HttpClient) {}
  addProduct(data: ProductData) {
    return this.http.post(`${this.baseUrl}/products`, data);
  }

  productList() {
    return this.http.get<ProductData[]>(`${this.baseUrl}/products`);
  }

  deleteProduct(id: ProductData['id']) {
    return this.http.delete(`${this.baseUrl}/products/${id}`);
  }

  getProduct(id: ProductData['id']) {
    return this.http.get<ProductData>(`${this.baseUrl}/products/${id}`);
  }

  updateProduct(product: ProductData) {
    return this.http.put<ProductData>(`${this.baseUrl}/products/${product.id}`, product);
  }

  popularProducts() {
    if (!this.popularProducts$) {
      this.popularProducts$ = this.http.get<ProductData[]>(`${this.baseUrl}/products`).pipe(
        map((products) => products.slice(0, 3)),
        shareReplay(1),
      );
    }

    return this.popularProducts$;
  }

  trendyProducts() {
    if (!this.trendyProducts$) {
      this.trendyProducts$ = this.http.get<ProductData[]>(`${this.baseUrl}/products`).pipe(
        map((products) => products.slice(0, 8)),
        shareReplay(1),
      );
    }

    return this.trendyProducts$;
  }

  searchProducts(query: string) {
    const trimmed = query.trim();
    const params = new HttpParams().set('q', trimmed);
    return this.http.get<ProductData[]>(`${this.baseUrl}/products`, { params });
  }

  localAddCart(product: ProductData) {
    let cartData = [];
    let localCart = localStorage.getItem('localCart');

    if (!localCart) {
      cartData.push(product);
    } else {
      cartData = JSON.parse(localCart);
      cartData.push(product);
    }

    localStorage.setItem('localCart', JSON.stringify(cartData));
    this.cartData.emit(cartData);
  }

  removeFromCart(productId: number | string) {
    let cartData = localStorage.getItem('localCart');
    if (cartData) {
      let products: ProductData[] = JSON.parse(cartData);
      let items = products.filter((item) => item.id.toString() != productId.toString());
      localStorage.setItem('localCart', JSON.stringify(items));
      this.cartData.emit(items);
    }
  }

  addToCart(cartData: CardData) {
    return this.http.post(`${this.baseUrl}/cart`, cartData);
  }

  getCartList(userId: number | string) {
    return this.http
      .get<ProductData[]>('http://localhost:3000/cart?userId=' + userId, {
        observe: 'response',
      })
      .subscribe((result) => {
        console.warn(result);
        if (result && result.body) {
          this.cartData.emit(result.body);
        }
      });
  }

  removeToCart(cartId: string | number) {
    return this.http.delete('http://localhost:3000/cart/' + cartId);
  }

  currentCart() {
    let userStore = localStorage.getItem('user');
    let userData = userStore && JSON.parse(userStore);
    return this.http.get<CardData[]>('http://localhost:3000/cart?userId=' + userData.id);
  }

  orderNow(data: Order) {
    return this.http.post('http://localhost:3000/orders', data);
  }
  orderList() {
    let userStore = localStorage.getItem('user');
    let userData = userStore && JSON.parse(userStore);
    return this.http.get<Order[]>('http://localhost:3000/orders?userId=' + userData.id);
  }

  deleteCartItems(cartId: number | string) {
    return this.http.delete('http://localhost:3000/cart/' + cartId).subscribe((result) => {
      this.cartData.emit([]);
    });
  }

  cancelOrder(orderId: number | string) {
    return this.http.delete('http://localhost:3000/orders/' + orderId);
  }
}
