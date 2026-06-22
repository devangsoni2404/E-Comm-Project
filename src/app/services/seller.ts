import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Login, SignUp } from '../data-type';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Seller {
  isSellerLoggedIn = new BehaviorSubject<boolean>(false);
  isLoginError = new BehaviorSubject<boolean>(false);

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  userSignUp(data: SignUp) {
    const url = 'http://localhost:3000/seller';
    return this.http.post(url, data, { observe: 'response' }).subscribe((result) => {
      this.isSellerLoggedIn.next(true);
      localStorage.setItem('seller', JSON.stringify(result.body));
      this.router.navigate(['seller-home']);
    });
  }

  reloadSeller() {
    if (localStorage.getItem('seller')) {
      this.isSellerLoggedIn.next(true);
      this.router.navigate(['seller-home']);
    }
  }

  userLogin(data: Login) {
    const url = 'http://localhost:3000/seller';
    // console.log(data);
    this.http
      .get(`http://localhost:3000/seller?email=${data.email}&password=${data.password}`, {
        observe: 'response',
      })
      .subscribe((result: any) => {
        // console.log(result);
        if (result && result.body.length) {
          console.log('User logged in');
          localStorage.setItem('seller', JSON.stringify(result.body));
          this.isLoginError.next(false);
          this.router.navigate(['seller-home']);
        } else {
          console.warn('Not Logged in');
          this.isLoginError.next(true);
        }
      });
  }
}
