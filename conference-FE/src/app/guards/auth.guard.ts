import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isLoggedIn) {
    router.navigate(['/login']);
    return false;
  }
  return true;
};

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.hasRoleId(3)) { // 3 = Admin
    router.navigate(['/unauthorized']);
    return false;
  }
  return true;
};

export const authorGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.hasRoleId(1)) { // 1 = Author
    router.navigate(['/unauthorized']);
    return false;
  }
  return true;
};

export const reviewerGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.hasRoleId(2)) { // 2 = Reviewer
    router.navigate(['/unauthorized']);
    return false;
  }
  return true;
};