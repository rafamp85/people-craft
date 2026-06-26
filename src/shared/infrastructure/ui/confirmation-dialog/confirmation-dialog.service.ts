import { Injectable, signal } from '@angular/core';

import {
  ConfirmationDialog,
  ConfirmationDialogOptions,
} from '@shared/domain/confirmation-dialog.port';

export interface ConfirmationDialogState extends ConfirmationDialogOptions {
  readonly confirming: boolean;
}

@Injectable()
export class ConfirmationDialogService implements ConfirmationDialog {
  readonly state = signal<ConfirmationDialogState | null>(null);

  private resolveFn: ((confirmed: boolean) => void) | null = null;

  confirm(options: ConfirmationDialogOptions): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      this.resolveFn = resolve;
      this.state.set({
        ...options,
        confirmLabel: options.confirmLabel ?? 'Confirm',
        cancelLabel: options.cancelLabel ?? 'Cancel',
        confirming: false,
      });
    });
  }

  confirmAction(): void {
    const current = this.state();

    if (!current || current.confirming) {
      return;
    }

    this.state.set({ ...current, confirming: true });
    this.finish(true);
  }

  cancelAction(): void {
    this.finish(false);
  }

  private finish(confirmed: boolean): void {
    this.resolveFn?.(confirmed);
    this.resolveFn = null;
    this.state.set(null);
  }
}
