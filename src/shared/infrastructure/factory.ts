import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideState } from '@ngrx/store';

import { AngularHttpClientAdapter } from './http/angular-http-client';
import { erpAppInterceptor } from './http/erp-app.interceptor';
import { loadingInterceptor } from './http/loading.interceptor';
import { HTTP_CLIENT } from './http/http-client.port';
import { provideDateFormat } from './date/date-format.providers';
import { provideConfirmationDialog } from './ui/confirmation-dialog/confirmation-dialog.providers';
import { loadingFeature } from './store/loading/loading.reducer';

export function provideSharedInfrastructure(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideHttpClient(withInterceptors([erpAppInterceptor, loadingInterceptor])),
    provideState(loadingFeature),
    provideDateFormat(),
    ...provideConfirmationDialog(),
    {
      provide: HTTP_CLIENT,
      useClass: AngularHttpClientAdapter,
    },
  ]);
}
