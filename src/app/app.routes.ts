import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/dashboard/dashboard.component').then((m) => m.DashboardComponent),
  },
  {
    path: 'detail/:id',
    loadComponent: () =>
      import('./components/detail/detail.component').then((m) => m.DetailComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
