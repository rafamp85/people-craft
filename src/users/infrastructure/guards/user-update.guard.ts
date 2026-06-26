import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export function canEditUser(userId: string): boolean {
  const numericId = Number(userId);
  return Number.isNaN(numericId) || numericId <= 10;
}

export const userUpdateGuard: CanActivateFn = (route) => {
  const userId = route.paramMap.get('id');

  if (!userId || canEditUser(userId)) {
    return true;
  }

  return inject(Router).createUrlTree(['/users']);
};
