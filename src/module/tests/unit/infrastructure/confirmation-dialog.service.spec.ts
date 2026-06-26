import { TestBed } from '@angular/core/testing';

import { ConfirmationDialogService } from '@module/infrastructure/adapters/confirmation-dialog.service';

describe('ConfirmationDialogService', () => {
  let service: ConfirmationDialogService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ConfirmationDialogService],
    });

    service = TestBed.inject(ConfirmationDialogService);
  });

  it('resolves true when confirmed and false when cancelled', async () => {
    const confirmPromise = service.confirm({
      title: 'Delete item',
      message: 'Are you sure?',
    });

    service.confirmAction();
    await expect(confirmPromise).resolves.toBe(true);

    const cancelPromise = service.confirm({
      title: 'Delete item',
      message: 'Are you sure?',
    });

    service.cancelAction();
    await expect(cancelPromise).resolves.toBe(false);
  });
});
