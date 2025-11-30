import { Routes } from '@angular/router';
import { authGuardGuard } from '@core/guards/auth-guard.guard';

export default [
  {
    path: 'secretaria',
    children: [
      {
        path: 'crear-secretaria',
        data: { title: 'crear medico', roles: ['doctor', 'superadmin'] },
        canActivate: [authGuardGuard],
        loadComponent: () =>
          import('./page/crear-secretaria/crear-secretaria.component'),
      },
      {
        path: 'ver-secretarias',
        data: { title: 'crear medico', roles: ['doctor', 'superadmin'] },
        canActivate: [authGuardGuard],
        loadComponent: () =>
          import('./page/ver-secretarias/ver-seceretarias.component'),
      },
    ],
  },
  {
    path: 'paciente',
    children: [
      {
        path: 'crear-paciente',
        data: { title: 'crear medico', roles: ['doctor', 'superadmin'] },
        canActivate: [authGuardGuard],
        loadComponent: () =>
          import('./page/crear-paciente/crear-pasciente.component'),
      },
      {
        path: 'ver-pacientes',
        data: { title: 'crear medico', roles: ['doctor', 'superadmin'] },
        canActivate: [authGuardGuard],
        loadComponent: () =>
          import('./page/ver-pacientes/ver-pacientes.component'),
      },
    ],
  },
] as Routes;
