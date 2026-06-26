import { Component, inject } from '@angular/core';

import { ConfirmationDialogService } from '@module/infrastructure/adapters/confirmation-dialog.service';

@Component({
  selector: 'app-confirmation-dialog',
  templateUrl: './confirmation-dialog.component.html',
  styleUrl: './confirmation-dialog.component.scss',
})
export class ConfirmationDialogComponent {
  protected readonly dialog = inject(ConfirmationDialogService);

  protected confirm(): void {
    this.dialog.confirmAction();
  }

  protected cancel(): void {
    this.dialog.cancelAction();
  }
}
