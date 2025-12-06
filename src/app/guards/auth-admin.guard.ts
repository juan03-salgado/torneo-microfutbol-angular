import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const adminGuard: CanActivateFn = () => {
  const rol = localStorage.getItem('rol');

  if(rol === 'Administrador'){
    return true;
  }

  const router = inject(Router);
  router.navigate(['/login']);
  return false;
};
