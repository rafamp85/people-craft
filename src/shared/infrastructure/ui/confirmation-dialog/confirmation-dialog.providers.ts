import { Provider } from '@angular/core';

import { CONFIRMATION_DIALOG } from '@shared/domain/confirmation-dialog.port';

import { ConfirmationDialogService } from './confirmation-dialog.service';

export function provideConfirmationDialog(): Provider[] {
  return [
    ConfirmationDialogService,
    {
      provide: CONFIRMATION_DIALOG,
      useExisting: ConfirmationDialogService,
    },
  ];
}
