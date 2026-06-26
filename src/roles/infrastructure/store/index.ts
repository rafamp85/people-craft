import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';

import { rolesFeature } from './roles.reducer';
import { RolesEffects } from './roles.effects';

export function provideRolesStore(): EnvironmentProviders {
  return makeEnvironmentProviders([provideState(rolesFeature), provideEffects(RolesEffects)]);
}
