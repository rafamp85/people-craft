import { createSelector } from '@ngrx/store';

import { selectPendingDeleteId, selectUsers } from './users.reducer';

export const selectPendingDeleteUser = createSelector(
  selectUsers,
  selectPendingDeleteId,
  (users, pendingDeleteId) => users.find((user) => user.id === pendingDeleteId) ?? null,
);
