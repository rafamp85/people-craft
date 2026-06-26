import { Routes } from '@angular/router';

import { provideRolesFeature } from './roles.providers';

export const ROLES_ROUTES: Routes = [
  {
    path: '',
    providers: [provideRolesFeature()],
    loadComponent: () =>
      import('./infrastructure/ui/role-list/role-list.component').then((m) => m.RoleListComponent),
  },
];
