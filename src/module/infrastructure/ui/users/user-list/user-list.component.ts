import { Component, inject, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { CONFIRMATION_DIALOG } from '@common/domain/confirmation-dialog.port';
import { LoadingIndicatorComponent } from '@common/infrastructure/ui/loading-indicator/loading-indicator.component';
import { UserListItemDto } from '@module/application/dtos/user.dto';
import { UsersActions } from '@module/infrastructure/adapters/store/users/users.actions';
import {
  selectDeletingId,
  selectError,
  selectLoading,
  selectUsers,
} from '@module/infrastructure/adapters/store/users/users.reducer';
import { canEditUser } from '@module/infrastructure/adapters/guards/user-update.guard';

@Component({
  selector: 'app-user-list',
  imports: [RouterLink, LoadingIndicatorComponent],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
})
export class UserListComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly confirmationDialog = inject(CONFIRMATION_DIALOG);

  protected readonly users = toSignal(this.store.select(selectUsers), { initialValue: [] });
  protected readonly loading = toSignal(this.store.select(selectLoading), { initialValue: false });
  protected readonly error = toSignal(this.store.select(selectError), { initialValue: null });
  protected readonly deletingId = toSignal(this.store.select(selectDeletingId), { initialValue: null });

  protected readonly canEditUser = canEditUser;

  ngOnInit(): void {
    this.store.dispatch(UsersActions.loadUsers());
  }

  protected async requestDelete(user: UserListItemDto): Promise<void> {
    const confirmed = await this.confirmationDialog.confirm({
      title: 'Delete user',
      message: `Are you sure you want to delete ${user.name}? This action cannot be undone.`,
      confirmLabel: 'Delete user',
    });

    if (confirmed) {
      this.store.dispatch(UsersActions.deleteUser({ id: user.id }));
    }
  }
}
