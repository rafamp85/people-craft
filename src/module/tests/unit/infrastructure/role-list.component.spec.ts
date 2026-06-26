import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { CONFIRMATION_DIALOG } from '@common/domain/confirmation-dialog.port';
import { RolesActions } from '@module/infrastructure/adapters/store/roles/roles.actions';
import { RoleListComponent } from '@module/infrastructure/ui/roles/role-list/role-list.component';

describe('RoleListComponent', () => {
  let store: MockStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoleListComponent],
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

  it('should create and dispatch loadRoles on init', () => {
    const dispatchSpy = vi.spyOn(store, 'dispatch');
    const fixture = TestBed.createComponent(RoleListComponent);

    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
    expect(dispatchSpy).toHaveBeenCalledWith(RolesActions.loadRoles());
  });
});
