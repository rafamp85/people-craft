import { InjectionToken } from '@angular/core';

export interface ConfirmationDialogOptions {
  readonly title: string;
  readonly message: string;
  readonly confirmLabel?: string;
  readonly cancelLabel?: string;
}

export interface ConfirmationDialog {
  confirm(options: ConfirmationDialogOptions): Promise<boolean>;
}

export const CONFIRMATION_DIALOG = new InjectionToken<ConfirmationDialog>('CONFIRMATION_DIALOG');
