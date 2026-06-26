import { Component, inject, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { LoadingIndicatorComponent } from '@shared/infrastructure/ui/loading-indicator/loading-indicator.component';

import { canEditUser } from '../../guards/user-update.guard';
import { UsersActions } from '../../store/users.actions';
import {
  selectDeletingId,
  selectError,
  selectLoading,
  selectPendingDeleteId,
  selectUsers,
} from '../../store/users.reducer';
import { selectPendingDeleteUser } from '../../store/users.selectors';

@Component({
  selector: 'app-user-list',
  imports: [RouterLink, LoadingIndicatorComponent],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
})
export class UserListComponent implements OnInit {
  private readonly store = inject(Store);

  protected readonly users = toSignal(this.store.select(selectUsers), { initialValue: [] });
  protected readonly loading = toSignal(this.store.select(selectLoading), { initialValue: false });
  protected readonly error = toSignal(this.store.select(selectError), { initialValue: null });
  protected readonly deletingId = toSignal(this.store.select(selectDeletingId), { initialValue: null });
  protected readonly pendingDeleteId = toSignal(this.store.select(selectPendingDeleteId), {
    initialValue: null,
  });
  protected readonly pendingDeleteUser = toSignal(this.store.select(selectPendingDeleteUser), {
    initialValue: null,
  });

  protected readonly canEditUser = canEditUser;

  ngOnInit(): void {
    this.store.dispatch(UsersActions.loadUsers());
  }

  protected requestDelete(id: string): void {
    this.store.dispatch(UsersActions.requestDelete({ id }));
  }

  protected cancelDelete(): void {
    this.store.dispatch(UsersActions.cancelDelete());
  }

  protected confirmDelete(): void {
    const id = this.pendingDeleteId();

    if (id) {
      this.store.dispatch(UsersActions.deleteUser({ id }));
    }
  }
}
