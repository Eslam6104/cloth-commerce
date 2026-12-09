import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

export const matchGuard: CanMatchFn = (route, segments) => {
  const _authService = inject(AuthService);
  const _router = inject(Router);
  if(_authService.checkIfLogedInWithRole('user')){
 return true;
  }
_router.navigate(['/login']);
  return false;
 
};
