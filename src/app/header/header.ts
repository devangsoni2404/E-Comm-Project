import { ChangeDetectorRef, Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgFor, NgIf, NgSwitch, NgSwitchCase } from '@angular/common';
import { TitleCasePipe } from '@angular/common';
import { Product } from '../services/product';
import { ProductData } from '../data-type';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, NgIf, NgSwitch, NgSwitchCase, TitleCasePipe, NgFor],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  menuType: string = 'default';
  sellerName: string = '';
  userName: string = '';
  searchResult: ProductData[] = [];
  cartItems: number = 0;
  constructor(
    private route: Router,
    private productService: Product,
    private changeRef: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.route.events.subscribe((val: any) => {
      if (val.url) {
        if (localStorage.getItem('seller') && val.url.includes('seller')) {
          console.log('in seller area');
          this.menuType = 'seller';
          if (localStorage.getItem('seller')) {
            const sellerStore = localStorage.getItem('seller');
            const sellerData = sellerStore && JSON.parse(sellerStore);
            const sellerObj = Array.isArray(sellerData) ? sellerData[0] : sellerData;
            this.sellerName = sellerObj?.name ?? '';
          }
        } else if (localStorage.getItem('user')) {
          let userStore = localStorage.getItem('user');
          let userData = userStore && JSON.parse(userStore);
          this.userName = userData.name;
          this.menuType = 'user';
        } else {
          this.menuType = 'default';
          console.log('outside seller');
        }
      }
    });
    const cart = localStorage.getItem('localCart');
    if (cart) {
      this.cartItems = JSON.parse(cart).length;
    }

    this.productService.cartData.subscribe((items) => {
      this.cartItems = items.length;
      // This app runs without Zone.js, so this service event must explicitly
      // request a render of the header after an async API update.
      this.changeRef.markForCheck();
    });

    // A logged-in user's cart lives in the API, not in localStorage. Reload it
    // when the header is created so a browser refresh keeps the count correct.
    const user = localStorage.getItem('user');
    if (user) {
      this.productService.getCartList(JSON.parse(user).id);
    }
  }

  logout() {
    localStorage.removeItem('seller');
    this.route.navigate(['/']);
  }

  searchProduct(query: KeyboardEvent) {
    const element = query.target as HTMLInputElement | null;
    const value = element?.value?.trim() ?? '';

    if (value.length < 2) {
      this.searchResult = [];
      return;
    }

    this.productService.searchProducts(value).subscribe((result) => {
      this.searchResult = (result ?? []).slice(0, 5);
    });
  }

  clearSearch() {
    this.searchResult = [];
  }

  submitSearch(val: string) {
    // console.log(val);
    this.route.navigate([`search/${val}`]);
  }

  userLogout() {
    localStorage.removeItem('user');
    this.route.navigate(['/user-auth']);
    this.productService.cartData.emit([]);
  }
}
