import { createSelector } from '@ngrx/store';

import { selectPendingRequests } from './loading.reducer';

export const selectIsGlobalLoading = createSelector(
  selectPendingRequests,
  (pendingRequests) => pendingRequests > 0,
);
