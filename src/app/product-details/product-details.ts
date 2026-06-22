import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { of } from 'rxjs';
import { catchError, distinctUntilChanged, finalize, map, switchMap, tap, timeout } from 'rxjs/operators';
import { Product } from '../services/product';
import { ProductData } from '../data-type';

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
  loading = true;
  error = '';
  quantity = 1;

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
        if (!this.error && !product) this.error = 'Product not found.';
        this.loading = false;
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
}
