import { Routes } from '@angular/router';

export default [
  {
    path: 'medico',
    children: [
      {
        path: 'crear-medico',
        loadComponent: () =>
          import('./page/crear-medico/crear-medico.component'),
      },
      {
        path: 'ver-medicos',
        loadComponent: () => import('./page/ver-medicos/ver-medicos.component'),
      },
    ],
  },
] as Routes;
