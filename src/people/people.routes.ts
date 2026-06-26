import { Routes } from '@angular/router';

import { providePeopleFeature } from './people.providers';

export const PEOPLE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./infrastructure/ui/people-list/people-list.component').then((m) => m.PeopleListComponent),
    providers: [providePeopleFeature()],
  },
];
