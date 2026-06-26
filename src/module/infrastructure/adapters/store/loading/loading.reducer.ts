import { createFeature, createReducer, on } from '@ngrx/store';

import { LoadingActions } from './loading.actions';

export interface LoadingState {
  readonly pendingRequests: number;
}

const initialState: LoadingState = {
  pendingRequests: 0,
};

export const loadingFeature = createFeature({
  name: 'loading',
  reducer: createReducer(
    initialState,
    on(LoadingActions.requestStarted, (state) => ({
      ...state,
      pendingRequests: state.pendingRequests + 1,
    })),
    on(LoadingActions.requestEnded, (state) => ({
      ...state,
      pendingRequests: Math.max(0, state.pendingRequests - 1),
    })),
  ),
});

export const { selectPendingRequests, selectLoadingState } = loadingFeature;
