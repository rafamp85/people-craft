import { TestBed } from '@angular/core/testing';

import { ConfirmationDialogService } from './confirmation-dialog.service';

describe('ConfirmationDialogService', () => {
  let service: ConfirmationDialogService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ConfirmationDialogService],
    });

    service = TestBed.inject(ConfirmationDialogService);
  });

  it('resolves true when confirmed', async () => {
    const promise = service.confirm({
      title: 'Delete item',
      message: 'Are you sure?',
    });

    service.confirmAction();

    await expect(promise).resolves.toBe(true);
    expect(service.state()).toBeNull();
  });

  it('resolves false when cancelled', async () => {
    const promise = service.confirm({
      title: 'Delete item',
      message: 'Are you sure?',
    });

    service.cancelAction();

    await expect(promise).resolves.toBe(false);
    expect(service.state()).toBeNull();
  });
});
