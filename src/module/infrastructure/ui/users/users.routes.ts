import { Routes } from '@angular/router';

import { userUpdateGuard } from '@module/infrastructure/adapters/guards/user-update.guard';
import { provideUsersFeature } from './users.providers';

export const USERS_ROUTES: Routes = [
  {
    path: '',
    providers: [provideUsersFeature()],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./user-list/user-list.component').then((m) => m.UserListComponent),
      },
      {
        path: 'new',
        loadComponent: () =>
          import('./user-form/user-form.component').then((m) => m.UserFormComponent),
      },
      {
        path: ':id/edit',
        canActivate: [userUpdateGuard],
        loadComponent: () =>
          import('./user-form/user-form.component').then((m) => m.UserFormComponent),
      },
    ],
  },
];
