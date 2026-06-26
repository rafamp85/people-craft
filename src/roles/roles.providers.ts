import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';

import { provideRolesInfrastructure } from './infrastructure/factory';
import { provideRolesStore } from './infrastructure/store';

export function provideRolesFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([provideRolesInfrastructure(), provideRolesStore()]);
}
