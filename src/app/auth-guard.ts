import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Seller } from './services/seller';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(Seller);
  const router = inject(Router);

  if (authService.isSellerLoggedIn.value) {
    return true;
  }

  if (localStorage.getItem('seller')) {
    return true;
  }

  return false;
};