import { createFeature, createReducer, on } from '@ngrx/store';

import { RoleListItemDto } from '@module/application/dtos/role.dto';
import { RolesActions } from './roles.actions';

export interface RolesState {
  readonly roles: RoleListItemDto[];
  readonly loading: boolean;
  readonly deletingId: string | null;
  readonly error: string | null;
}

const initialState: RolesState = {
  roles: [],
  loading: false,
  deletingId: null,
  error: null,
};

export const rolesFeature = createFeature({
  name: 'roles',
  reducer: createReducer(
    initialState,
    on(RolesActions.loadRoles, (state) => ({
      ...state,
      loading: true,
      error: null,
    })),
    on(RolesActions.loadRolesSuccess, (state, { roles }) => ({
      ...state,
      loading: false,
      roles,
    })),
    on(RolesActions.loadRolesFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error,
    })),
    on(RolesActions.deleteRole, (state, { id }) => ({
      ...state,
      deletingId: id,
      error: null,
    })),
    on(RolesActions.deleteRoleSuccess, (state) => ({
      ...state,
      deletingId: null,
    })),
    on(RolesActions.deleteRoleFailure, (state, { error }) => ({
      ...state,
      deletingId: null,
      error,
    })),
  ),
});

export const { selectRoles, selectLoading, selectDeletingId, selectError } = rolesFeature;
