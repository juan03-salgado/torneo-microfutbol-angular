import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const delegadoGuard: CanActivateFn = () => {
  const rol = localStorage.getItem('rol');

  if(rol === 'Delegado'){
    return true;
  }

  const router = inject(Router);
  router.navigate(['/login']);
  return false;

};
