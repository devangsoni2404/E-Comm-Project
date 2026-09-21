import { CommonModule, JsonPipe } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { of } from 'rxjs';
import {
  catchError,
  distinctUntilChanged,
  finalize,
  map,
  switchMap,
  tap,
  timeout,
} from 'rxjs/operators';
import { Product } from '../services/product';
import { CardData, ProductData } from '../data-type';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  private readonly destroyRef = inject(DestroyRef);

  productData: ProductData | null = null;
  cartData: ProductData | null = null;
  loading = true;
  error = '';
  quantity = 1;
  removeToCart: boolean = false;
  removeItem: ProductData | undefined;

  constructor(
    private activeRoute: ActivatedRoute,
    private productService: Product,
    private changeRef: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.activeRoute.paramMap
      .pipe(
        map((params) => (params.get('productId') ?? '').trim()),
        distinctUntilChanged(),
        tap(() => {
          this.loading = true;
          this.error = '';
          this.productData = null;
        }),
        switchMap((productId) => {
          if (!productId) {
            this.error = 'Missing product id.';
            return of(null);
          }

          return this.productService.getProduct(productId).pipe(
            timeout({ first: 8000 }),
            catchError(() => {
              this.error = 'Unable to load product details.';
              return of(null);
            }),
            finalize(() => {
              this.loading = false;
              this.changeRef.detectChanges();
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((product) => {
        this.productData = product;
        this.cartData = null;
        if (!this.error && !product) this.error = 'Product not found.';
        this.loading = false;

        this.removeToCart = false;

        if (this.productData?.id) {
          const cartData = localStorage.getItem('localCart');

          if (cartData) {
            const products: ProductData[] = JSON.parse(cartData);

            const productExists = products.some(
              (item: ProductData) => item.id?.toString() === this.productData?.id?.toString(),
            );

            this.removeToCart = productExists;
          }
        }

        const user = localStorage.getItem('user');
        if (user) {
          const userId = JSON.parse(user).id;
          this.productService.getCartList(userId);

          this.productService.cartData.subscribe((result: ProductData[]) => {
            const item = result.filter(
              (cartItem: ProductData) =>
                this.productData?.id.toString() === cartItem.productId?.toString(),
            );

            if (item.length) {
              this.removeItem = item[0];
              this.cartData = item[0];
              this.removeToCart = true;
            }
          });
        }

        this.changeRef.detectChanges();
      });
  }

  decrementQty() {
    this.quantity = Math.max(1, this.quantity - 1);
    this.changeRef.detectChanges();
  }

  incrementQty() {
    this.quantity = this.quantity + 1;
    this.changeRef.detectChanges();
  }

  onQtyChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const parsed = Number.parseInt(input.value, 10);
    this.quantity = Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
    input.value = String(this.quantity);
    this.changeRef.detectChanges();
  }

  AddToCart() {
    if (this.productData) {
      this.productData.quantity = this.quantity;
      if (!localStorage.getItem('user')) {
        this.productService.localAddCart(this.productData);
        this.removeToCart = true;
      } else {
        let user = localStorage.getItem('user');
        if (user) {
          let userId = JSON.parse(user).id;
          let cardData: CardData = {
            ...this.productData,
            productId: this.productData.id,
            userId,
          };
          delete (cardData as Partial<CardData>).id;
          this.productService.addToCart(cardData).subscribe((result) => {
            if (result) {
              this.productService.getCartList(userId);
              this.removeToCart = true;
            }
          });
        }
      }
    }
  }

  RemoveToCart(productId: number | string) {
    console.log(productId);
    if (!localStorage.getItem('user')) {
      this.productService.removeFromCart(productId);
    } else {
      let user = localStorage.getItem('user');
      let userId = user && JSON.parse(user).id;
      //  console.warn("this item remove from cart : ",this.removeItem);
      this.removeItem &&
        this.productService.removeToCart(this.removeItem?.id).subscribe((result) => {
          if (result) {
            this.productService.getCartList(userId);
          }
        });
    }
    this.removeToCart = false;
  }
}
