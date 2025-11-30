import { Routes } from '@angular/router';
import { authGuardGuard } from '@core/guards/auth-guard.guard';
import { UserTypes } from '@core/shared/enums/user-types.enum';

export default [
  {
    path: 'login',
    loadComponent: () =>
      import('./login/page/login.component').then((e) => e.LoginComponent),
  },

  { path: '**', redirectTo: 'common/nofound', pathMatch: 'full' },
] as Routes;
