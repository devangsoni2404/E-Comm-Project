import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Seller } from '../services/seller';
import { Login, SignUp } from '../data-type';
import { NgIf } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-seller-auth',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './seller-auth.html',
  styleUrl: './seller-auth.css',
})
export class SellerAuth {
  showLogin = false;
  authError: string = '';

  constructor(private sellerService: Seller,private chageRef:ChangeDetectorRef) {}

  ngOnInit(): void {
    this.sellerService.reloadSeller();
    this.sellerService.isLoginError.subscribe((isError) => {
      this.authError = isError ? 'Email or password is not correct' : '';
    });
  }

  signUp(data: SignUp): void {
    console.log(data);
    this.sellerService.userSignUp(data);
  }

  login(data: Login): void {
    this.sellerService.userLogin(data);
    this.sellerService.isLoginError.subscribe((isError)=>{
      if(isError){
        this.authError="Email or password is not correct";
        this.chageRef.detectChanges();
      }
    })
  }

  openLogin() {
    this.showLogin = true;
  }

  openSignUp() {
    this.showLogin = false;
  }
}
