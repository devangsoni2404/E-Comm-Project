import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EventEmitter } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { Product } from '../services/product';
import { ProductDetails } from './product-details';

describe('ProductDetails', () => {
  let component: ProductDetails;
  let fixture: ComponentFixture<ProductDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetails],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of({
              get: (key: string) => (key === 'productId' ? '1' : null),
            }),
          },
        },
        {
          provide: Product,
          useValue: {
            getProduct: () =>
              of({
                id: 1,
                name: 'Laptop',
                price: 1000,
                category: 'Electronics',
                color: 'Black',
                image: 'test.jpg',
                description: 'Great laptop',
              }),
            getCartList: () => undefined,
            localAddCart: () => undefined,
            removeFromCart: () => undefined,
            addToCart: () => of({}),
            cartData: new EventEmitter(),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should define a cart item state for the active product', () => {
    expect(component.productData?.id).toBe(1);
    expect(component.cartData).toBeNull();
  });
});
