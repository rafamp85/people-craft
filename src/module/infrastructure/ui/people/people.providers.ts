import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';

import { providePeopleInfrastructure } from '@module/infrastructure/adapters/people.factory';
import { PeopleListPresenter } from '@module/infrastructure/ui/people/people-list/people-list.presenter';

export function providePeopleFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([providePeopleInfrastructure(), PeopleListPresenter]);
}
