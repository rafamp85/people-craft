import { UsersActions } from '@users/infrastructure/store/users.actions';
import { usersFeature } from '@users/infrastructure/store/users.reducer';

describe('users reducer', () => {
  const initialState = usersFeature.reducer(undefined, { type: '@init' });

  it('sets loading when users are requested', () => {
    const state = usersFeature.reducer(initialState, UsersActions.loadUsers());
    expect(state.loading).toBe(true);
  });

  it('stores users on load success', () => {
    const users = [{ id: '1', name: 'Alice', email: 'alice@example.com', role: 'admin' as const }];
    const state = usersFeature.reducer(
      { ...initialState, loading: true },
      UsersActions.loadUsersSuccess({ users }),
    );

    expect(state.loading).toBe(false);
    expect(state.users).toEqual(users);
  });
});
