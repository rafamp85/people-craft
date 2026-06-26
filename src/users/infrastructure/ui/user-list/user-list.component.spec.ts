import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { CONFIRMATION_DIALOG } from '@shared/domain/confirmation-dialog.port';

import { UsersActions } from '../../store/users.actions';
import { UserListComponent } from './user-list.component';

describe('UserListComponent', () => {
  let store: MockStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserListComponent],
      providers: [
        provideRouter([]),
        provideMockStore(),
        {
          provide: CONFIRMATION_DIALOG,
          useValue: { confirm: vi.fn().mockResolvedValue(false) },
        },
      ],
    }).compileComponents();

    store = TestBed.inject(MockStore);
  });

  it('should create and dispatch loadUsers on init', () => {
    const dispatchSpy = vi.spyOn(store, 'dispatch');
    const fixture = TestBed.createComponent(UserListComponent);

    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
    expect(dispatchSpy).toHaveBeenCalledWith(UsersActions.loadUsers());
  });
});
