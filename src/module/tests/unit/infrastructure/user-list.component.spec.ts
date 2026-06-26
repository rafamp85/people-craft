import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { CONFIRMATION_DIALOG } from '@common/domain/confirmation-dialog.port';
import { UsersActions } from '@module/infrastructure/adapters/store/users/users.actions';
import { UserListComponent } from '@module/infrastructure/ui/users/user-list/user-list.component';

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
