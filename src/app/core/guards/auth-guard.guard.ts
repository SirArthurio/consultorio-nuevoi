import { effect, inject, signal } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from 'src/app/features/auth/store/auth.store';

export const authGuardGuard: CanActivateFn = (route, state) => {
  const currentUserStore = inject(AuthStore);
  const router = inject(Router);
  const requiredRoles = route.data['roles'] as string[];

  const userRole = currentUserStore.rol()?.name;
  if (userRole) {
    if (requiredRoles.includes(userRole)) {
      return true;
    }
  }

  alert('Acceso denegado. No tienes permisos.');
  router.navigate(['/shared/acces']);
  return false;
};
