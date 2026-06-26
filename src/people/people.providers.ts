import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';

import { providePeopleInfrastructure } from './infrastructure/factory';
import { PeopleListPresenter } from './infrastructure/ui/people-list/people-list.presenter';

export function providePeopleFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([providePeopleInfrastructure(), PeopleListPresenter]);
}
