import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, from, map, of, switchMap, tap } from 'rxjs';

import { DeleteUserUseCase } from '@module/application/use-cases/delete-user.use-case';
import { GetUserUseCase } from '@module/application/use-cases/get-user.use-case';
import { ListUsersUseCase } from '@module/application/use-cases/list-users.use-case';
import { SaveUserUseCase } from '@module/application/use-cases/save-user.use-case';
import { NOTIFICATION_PORT } from '@module/application/ports/notification.port';
import { UsersActions } from './users.actions';

@Injectable()
export class UsersEffects {
  private readonly actions$ = inject(Actions);
  private readonly listUsers = inject(ListUsersUseCase);
  private readonly getUser = inject(GetUserUseCase);
  private readonly saveUser = inject(SaveUserUseCase);
  private readonly deleteUser = inject(DeleteUserUseCase);
  private readonly notifications = inject(NOTIFICATION_PORT);
  private readonly router = inject(Router);

  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.loadUsers),
      switchMap(() =>
        from(this.listUsers.execute()).pipe(
          map((users) => UsersActions.loadUsersSuccess({ users })),
          catchError((error: unknown) =>
            of(
              UsersActions.loadUsersFailure({
                error: error instanceof Error ? error.message : 'Failed to load users',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  loadUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.loadUser),
      switchMap(({ id }) =>
        from(this.getUser.execute(id)).pipe(
          switchMap((user) => {
            if (!user) {
              return of(UsersActions.loadUserFailure({ error: 'User not found' }));
            }

            return of(UsersActions.loadUserSuccess({ user }));
          }),
          catchError((error: unknown) =>
            of(
              UsersActions.loadUserFailure({
                error: error instanceof Error ? error.message : 'Failed to load user',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  saveUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.saveUser),
      switchMap(({ input }) =>
        from(this.saveUser.execute(input)).pipe(
          map(() => UsersActions.saveUserSuccess()),
          catchError((error: unknown) =>
            of(
              UsersActions.saveUserFailure({
                error: error instanceof Error ? error.message : 'Failed to save user',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  saveUserSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(UsersActions.saveUserSuccess),
        tap(async () => {
          await this.notifications.notify('User saved');
          await this.router.navigate(['/users']);
        }),
      ),
    { dispatch: false },
  );

  deleteUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.deleteUser),
      switchMap(({ id }) =>
        from(this.deleteUser.execute(id)).pipe(
          map(() => UsersActions.deleteUserSuccess()),
          catchError((error: unknown) =>
            of(
              UsersActions.deleteUserFailure({
                error: error instanceof Error ? error.message : 'Failed to delete user',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  deleteUserSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.deleteUserSuccess),
      tap(() => void this.notifications.notify('User deleted')),
      map(() => UsersActions.loadUsers()),
    ),
  );
}
