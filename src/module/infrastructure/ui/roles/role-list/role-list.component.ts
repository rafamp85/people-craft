import { Component, inject, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { CONFIRMATION_DIALOG } from '@common/domain/confirmation-dialog.port';
import { LoadingIndicatorComponent } from '@common/infrastructure/ui/loading-indicator/loading-indicator.component';
import { RoleListItemDto } from '@module/application/dtos/role.dto';
import { RolesActions } from '@module/infrastructure/adapters/store/roles/roles.actions';
import {
  selectDeletingId,
  selectError,
  selectLoading,
  selectRoles,
} from '@module/infrastructure/adapters/store/roles/roles.reducer';

@Component({
  selector: 'app-role-list',
  imports: [RouterLink, LoadingIndicatorComponent],
  templateUrl: './role-list.component.html',
  styleUrl: './role-list.component.scss',
})
export class RoleListComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly confirmationDialog = inject(CONFIRMATION_DIALOG);

  protected readonly roles = toSignal(this.store.select(selectRoles), { initialValue: [] });
  protected readonly loading = toSignal(this.store.select(selectLoading), { initialValue: false });
  protected readonly error = toSignal(this.store.select(selectError), { initialValue: null });
  protected readonly deletingId = toSignal(this.store.select(selectDeletingId), { initialValue: null });

  ngOnInit(): void {
    this.store.dispatch(RolesActions.loadRoles());
  }

  protected async requestDelete(role: RoleListItemDto): Promise<void> {
    const confirmed = await this.confirmationDialog.confirm({
      title: 'Delete role',
      message: `Are you sure you want to delete the ${role.name} role? This action cannot be undone.`,
      confirmLabel: 'Delete role',
    });

    if (confirmed) {
      this.store.dispatch(RolesActions.deleteRole({ id: role.id }));
    }
  }
}
