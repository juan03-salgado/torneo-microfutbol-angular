import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const logeado = localStorage.getItem('logueado') === 'true';

  if(logeado) {
    return true;
  }

  const router = inject(Router);
  router.navigate(['/login']);
  return false;
};
