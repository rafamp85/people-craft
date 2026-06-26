import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'users',
    pathMatch: 'full',
  },
  {
    path: 'users',
    loadChildren: () => import('../users/users.routes').then((m) => m.USERS_ROUTES),
  },
  {
    path: 'roles',
    loadChildren: () => import('../roles/roles.routes').then((m) => m.ROLES_ROUTES),
  },
  {
    path: 'people',
    loadChildren: () => import('../people/people.routes').then((m) => m.PEOPLE_ROUTES),
  },
];
