import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';

import { provideUsersInfrastructure } from '@module/infrastructure/adapters/users.factory';
import { provideUsersStore } from '@module/infrastructure/adapters/store/users';

export function provideUsersFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([provideUsersInfrastructure(), provideUsersStore()]);
}
