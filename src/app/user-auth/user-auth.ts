import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Login, SignUp } from '../data-type';
import { User } from '../services/user';

@Component({
  selector: 'app-user-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-auth.html',
  styleUrl: './user-auth.css',
})
export class UserAuth {
  toggleForm = false;

  constructor(private userService: User) {}

  ngOnInit() {
    this.userService.userAuthReload();
  }

  signUp(val: SignUp) {
    console.log(val);
    this.userService.userSignUp(val);
  }

  login(val: Login) {
    console.log(val);
    this.userService.userLogin(val);
  }

  openLogin() {
    this.toggleForm = true;
  }

  openSignup() {
    this.toggleForm = !this.toggleForm;
  }
}
