import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';

import { provideRolesInfrastructure } from '@module/infrastructure/adapters/roles.factory';
import { provideRolesStore } from '@module/infrastructure/adapters/store/roles';

export function provideRolesFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([provideRolesInfrastructure(), provideRolesStore()]);
}
