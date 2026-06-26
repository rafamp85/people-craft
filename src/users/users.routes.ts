import { Routes } from '@angular/router';

import { userUpdateGuard } from './infrastructure/guards/user-update.guard';
import { provideUsersFeature } from './users.providers';

export const USERS_ROUTES: Routes = [
  {
    path: '',
    providers: [provideUsersFeature()],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./infrastructure/ui/user-list/user-list.component').then((m) => m.UserListComponent),
      },
      {
        path: 'new',
        loadComponent: () =>
          import('./infrastructure/ui/user-form/user-form.component').then((m) => m.UserFormComponent),
      },
      {
        path: ':id/edit',
        canActivate: [userUpdateGuard],
        loadComponent: () =>
          import('./infrastructure/ui/user-form/user-form.component').then((m) => m.UserFormComponent),
      },
    ],
  },
];
