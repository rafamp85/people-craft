import { createActionGroup, emptyProps, props } from '@ngrx/store';

import { RoleListItemDto } from '@module/application/dtos/role.dto';

export const RolesActions = createActionGroup({
  source: 'Roles',
  events: {
    'Load Roles': emptyProps(),
    'Load Roles Success': props<{ roles: RoleListItemDto[] }>(),
    'Load Roles Failure': props<{ error: string }>(),

    'Delete Role': props<{ id: string }>(),
    'Delete Role Success': emptyProps(),
    'Delete Role Failure': props<{ error: string }>(),
  },
});
