import { Injectable } from '@angular/core';
import { ProductData } from '../data-type';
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

}
