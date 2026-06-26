import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';

import { DeleteRoleUseCase } from '@module/application/use-cases/delete-role.use-case';
import { ListRolesUseCase } from '@module/application/use-cases/list-roles.use-case';
import { Role } from '@module/domain/entities/role.entity';
import {
  InMemoryRoleRepository,
  ROLE_REPOSITORY,
  RoleRepository,
} from '@module/domain/repositories/role.repository';

const SEED_ROLES = [
  Role.reconstitute('admin', 'Administrator', 'Full access to all application features'),
  Role.reconstitute('editor', 'Editor', 'Can create and update content'),
  Role.reconstitute('viewer', 'Viewer', 'Read-only access to application data'),
];

export function provideRolesInfrastructure(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: ROLE_REPOSITORY,
      useFactory: () => new InMemoryRoleRepository(SEED_ROLES),
    },
    {
      provide: ListRolesUseCase,
      useFactory: (repository: RoleRepository) => new ListRolesUseCase(repository),
      deps: [ROLE_REPOSITORY],
    },
    {
      provide: DeleteRoleUseCase,
      useFactory: (repository: RoleRepository) => new DeleteRoleUseCase(repository),
      deps: [ROLE_REPOSITORY],
    },
  ]);
}
