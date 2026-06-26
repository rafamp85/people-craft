import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, from, map, of, switchMap } from 'rxjs';

import { DeleteRoleUseCase } from '@module/application/use-cases/delete-role.use-case';
import { ListRolesUseCase } from '@module/application/use-cases/list-roles.use-case';
import { RolesActions } from './roles.actions';

@Injectable()
export class RolesEffects {
  private readonly actions$ = inject(Actions);
  private readonly listRoles = inject(ListRolesUseCase);
  private readonly deleteRole = inject(DeleteRoleUseCase);

  loadRoles$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RolesActions.loadRoles),
      switchMap(() =>
        from(this.listRoles.execute()).pipe(
          map((roles) => RolesActions.loadRolesSuccess({ roles })),
          catchError((error: unknown) =>
            of(
              RolesActions.loadRolesFailure({
                error: error instanceof Error ? error.message : 'Failed to load roles',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  deleteRole$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RolesActions.deleteRole),
      switchMap(({ id }) =>
        from(this.deleteRole.execute(id)).pipe(
          map(() => RolesActions.deleteRoleSuccess()),
          catchError((error: unknown) =>
            of(
              RolesActions.deleteRoleFailure({
                error: error instanceof Error ? error.message : 'Failed to delete role',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  deleteRoleSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RolesActions.deleteRoleSuccess),
      map(() => RolesActions.loadRoles()),
    ),
  );
}
