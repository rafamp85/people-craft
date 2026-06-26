import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';

import { usersFeature } from './users.reducer';
import { UsersEffects } from './users.effects';

export function provideUsersStore(): EnvironmentProviders {
  return makeEnvironmentProviders([provideState(usersFeature), provideEffects(UsersEffects)]);
}
