import { createFeature, createReducer, on } from '@ngrx/store';

import { UserFormDto, UserListItemDto } from '../../application/dtos/user.dto';
import { UsersActions } from './users.actions';

export interface UsersState {
  readonly users: UserListItemDto[];
  readonly selectedUser: UserFormDto | null;
  readonly loading: boolean;
  readonly saving: boolean;
  readonly deletingId: string | null;
  readonly pendingDeleteId: string | null;
  readonly error: string | null;
}

const initialState: UsersState = {
  users: [],
  selectedUser: null,
  loading: false,
  saving: false,
  deletingId: null,
  pendingDeleteId: null,
  error: null,
};

export const usersFeature = createFeature({
  name: 'users',
  reducer: createReducer(
    initialState,
    on(UsersActions.loadUsers, (state) => ({
      ...state,
      loading: true,
      error: null,
    })),
    on(UsersActions.loadUsersSuccess, (state, { users }) => ({
      ...state,
      loading: false,
      users,
    })),
    on(UsersActions.loadUsersFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error,
    })),
    on(UsersActions.loadUser, (state) => ({
      ...state,
      loading: true,
      selectedUser: null,
      error: null,
    })),
    on(UsersActions.loadUserSuccess, (state, { user }) => ({
      ...state,
      loading: false,
      selectedUser: user,
    })),
    on(UsersActions.loadUserFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error,
    })),
    on(UsersActions.saveUser, (state) => ({
      ...state,
      saving: true,
      error: null,
    })),
    on(UsersActions.saveUserSuccess, (state) => ({
      ...state,
      saving: false,
    })),
    on(UsersActions.saveUserFailure, (state, { error }) => ({
      ...state,
      saving: false,
      error,
    })),
    on(UsersActions.deleteUser, (state, { id }) => ({
      ...state,
      deletingId: id,
      error: null,
    })),
    on(UsersActions.deleteUserSuccess, (state) => ({
      ...state,
      deletingId: null,
      pendingDeleteId: null,
    })),
    on(UsersActions.deleteUserFailure, (state, { error }) => ({
      ...state,
      deletingId: null,
      error,
    })),
    on(UsersActions.requestDelete, (state, { id }) => ({
      ...state,
      pendingDeleteId: id,
    })),
    on(UsersActions.cancelDelete, (state) => ({
      ...state,
      pendingDeleteId: null,
    })),
  ),
});

export const {
  selectUsersState,
  selectUsers,
  selectSelectedUser,
  selectLoading,
  selectSaving,
  selectDeletingId,
  selectPendingDeleteId,
  selectError,
} = usersFeature;
