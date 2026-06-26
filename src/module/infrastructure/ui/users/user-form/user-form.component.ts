import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { email, form, FormField, required, submit } from '@angular/forms/signals';
import { LoadingIndicatorComponent } from '@common/infrastructure/ui/loading-indicator/loading-indicator.component';
import { SaveUserInput } from '@module/application/dtos/user.dto';
import { USER_ROLE_OPTIONS, UserRoleValue } from '@module/domain/entities/user-role.vo';
import { UsersActions } from '@module/infrastructure/adapters/store/users/users.actions';
import {
  selectError,
  selectLoading,
  selectSaving,
  selectSelectedUser,
} from '@module/infrastructure/adapters/store/users/users.reducer';

interface UserFormModel {
  readonly name: string;
  readonly email: string;
  readonly role: UserRoleValue;
}

@Component({
  selector: 'app-user-form',
  imports: [RouterLink, FormField, LoadingIndicatorComponent],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
})
export class UserFormComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);

  protected readonly roleOptions = USER_ROLE_OPTIONS;
  protected readonly userId = this.route.snapshot.paramMap.get('id');
  protected readonly isEditMode = this.userId !== null;

  protected readonly loading = toSignal(this.store.select(selectLoading), { initialValue: false });
  protected readonly saving = toSignal(this.store.select(selectSaving), { initialValue: false });
  protected readonly error = toSignal(this.store.select(selectError), { initialValue: null });
  protected readonly selectedUser = toSignal(this.store.select(selectSelectedUser), { initialValue: null });

  protected readonly userModel = signal<UserFormModel>({
    name: '',
    email: '',
    role: 'viewer',
  });

  protected readonly userForm = form(this.userModel, (schema) => {
    required(schema.name, { message: 'Name is required' });
    required(schema.email, { message: 'Email is required' });
    email(schema.email, { message: 'Enter a valid email address' });
    required(schema.role, { message: 'Role is required' });
  });

  constructor() {
    effect(() => {
      const user = this.selectedUser();

      if (!user) {
        return;
      }

      this.userModel.set({
        name: user.name,
        email: user.email,
        role: user.role,
      });
    });
  }

  ngOnInit(): void {
    if (this.userId) {
      this.store.dispatch(UsersActions.loadUser({ id: this.userId }));
      return;
    }

    this.userModel.set({ name: '', email: '', role: 'viewer' });
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();

    void submit(this.userForm, async () => {
      if (this.userForm().invalid()) {
        this.userForm().markAsTouched();
        return;
      }

      const input: SaveUserInput = {
        id: this.userId,
        ...this.userModel(),
      };

      this.store.dispatch(UsersActions.saveUser({ input }));
    });
  }
}
