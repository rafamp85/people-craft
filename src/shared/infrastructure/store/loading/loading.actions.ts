import { createActionGroup, emptyProps } from '@ngrx/store';

export const LoadingActions = createActionGroup({
  source: 'Loading',
  events: {
    'Request Started': emptyProps(),
    'Request Ended': emptyProps(),
  },
});
