import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError, distinctUntilChanged, map, shareReplay, switchMap } from 'rxjs/operators';
import { ProductData } from '../data-type';
import { Product } from '../services/product';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  query$: Observable<string>;
  results$: Observable<ProductData[]>;

  constructor(
    private activeRoute: ActivatedRoute,
    private productService: Product,
  ) {
    this.query$ = this.activeRoute.paramMap.pipe(
      map((params) => (params.get('query') ?? '').trim()),
      distinctUntilChanged(),
      shareReplay(1),
    );

    this.results$ = this.query$.pipe(
      switchMap((query) => (query ? this.productService.searchProducts(query) : of([]))),
      catchError(() => of([])),
      shareReplay(1),
    );
  }
}
