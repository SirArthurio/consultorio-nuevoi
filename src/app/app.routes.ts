import { Routes } from '@angular/router';
import { AppLayout } from './layout/component/app.layout';
import { Dashboard } from './features/shared/dashboard/dashboard';
import { authGuardGuard } from '@core/guards/auth-guard.guard';
import { UserTypes } from '@core/shared/enums/user-types.enum';

export const routes: Routes = [
  {
    path: '',
    component: AppLayout,
    children: [
      { path: '', component: Dashboard },
      {
        path: 'medico',
        loadChildren: () => import('./features/medico/medico.route'),
      },
      {
        path: 'common',
        loadChildren: () => import('./features/shared/common.route'),
      },
      {
        path: 'admin',
        loadChildren: () => import('./features/admin/admin.route'),
      },
    ],
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes'),
  },
  {
    path: 'shared',
    loadChildren: () => import('./core/shared/pages/shared.routes'),
  },

  { path: '**', redirectTo: 'shared/nofound', pathMatch: 'full' },
];
