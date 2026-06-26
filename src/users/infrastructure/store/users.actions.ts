import { createActionGroup, emptyProps, props } from '@ngrx/store';

import { SaveUserInput, UserFormDto, UserListItemDto } from '../../application/dtos/user.dto';

export const UsersActions = createActionGroup({
  source: 'Users',
  events: {
    'Load Users': emptyProps(),
    'Load Users Success': props<{ users: UserListItemDto[] }>(),
    'Load Users Failure': props<{ error: string }>(),

    'Load User': props<{ id: string }>(),
    'Load User Success': props<{ user: UserFormDto }>(),
    'Load User Failure': props<{ error: string }>(),

    'Save User': props<{ input: SaveUserInput }>(),
    'Save User Success': emptyProps(),
    'Save User Failure': props<{ error: string }>(),

    'Delete User': props<{ id: string }>(),
    'Delete User Success': emptyProps(),
    'Delete User Failure': props<{ error: string }>(),

    'Request Delete': props<{ id: string }>(),
    'Cancel Delete': emptyProps(),
  },
});
