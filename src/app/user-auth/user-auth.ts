import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CardData, Login, ProductData, SignUp } from '../data-type';
import { User } from '../services/user';
import { Product } from '../services/product';

@Component({
  selector: 'app-user-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-auth.html',
  styleUrl: './user-auth.css',
})
export class UserAuth {
  toggleForm = false;
  authError: string = '';

  constructor(
    private userService: User,
    private changeRef: ChangeDetectorRef,
    private productService: Product,
  ) {}

  ngOnInit() {
    this.userService.userAuthReload();
  }

  signUp(val: SignUp) {
    console.log(val);
    this.userService.userSignUp(val);
  }

  login(val: Login) {
    this.userService.userLogin(val);
    this.userService.invalidUserAuth.subscribe((result) => {
      if (result) {
        this.authError = 'Please Enter valid User Details';
        this.changeRef.detectChanges();
      } else {
        this.localCartToRemoteCart();
      }
    });
  }

  openLogin() {
    this.toggleForm = true;
  }

  openSignup() {
    this.toggleForm = !this.toggleForm;
  }

  localCartToRemoteCart() {
    let data = localStorage.getItem('localCart');
    let user = localStorage.getItem('user');
    let userId = user && JSON.parse(user).id;
    if (data) {
      let cartDetails: ProductData[] = JSON.parse(data);

      console.log(user);

      cartDetails.forEach((product: ProductData, index: number) => {
        let cartData: CardData = {
          ...product,
          productId: product.id,
          userId,
        };

        delete (cartData as Partial<CardData>).id;

        setTimeout(() => {
          this.productService.addToCart(cartData).subscribe((result) => {
            console.log('Added to DB Successfully');
          });
          if (cartDetails.length === index + 1) {
            localStorage.removeItem('localCart');
          }
        }, 500);
      });
    }

    setTimeout(() => {
      this.productService.getCartList(userId);
    }, 2000);
  }
}
