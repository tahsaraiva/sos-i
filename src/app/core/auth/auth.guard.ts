// src/app/core/guards/auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.isAuthenticated()) {
    router.navigate(['/login']);
    return false;
  }

  // Se a rota tiver dados de roles, checa o role do usuário
  const roles = route.data?.['roles'] as Array<string>;
  if (roles && !roles.includes(auth.getUserRole())) {
    router.navigate(['/access-denied']);
    return false;
  }

  return true;
};
