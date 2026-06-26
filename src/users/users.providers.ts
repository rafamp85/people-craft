import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';

import { provideUsersInfrastructure } from './infrastructure/factory';
import { provideUsersStore } from './infrastructure/store';

export function provideUsersFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([provideUsersInfrastructure(), provideUsersStore()]);
}
