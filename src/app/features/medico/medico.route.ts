import { Routes } from '@angular/router';

export default [
  {
    path: 'examenes',
    children: [
      {
        path: 'realizar-examen',
        loadComponent: () =>
          import('./realizar-examen/page/realizar-examen.component'),
      },
      {
        path: 'examen-perinatologia',
        loadComponent: () =>
          import(
            './examenes/pages/examen-perinatologia/examen-perinatologia.component'
          ),
      },
    ],
  },
] as Routes;
