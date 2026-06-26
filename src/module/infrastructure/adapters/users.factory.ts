import { EnvironmentProviders, InjectionToken, makeEnvironmentProviders } from '@angular/core';
import { HttpClient, HTTP_CLIENT } from '@module/infrastructure/adapters/http/http-client.port';

import { DeleteUserUseCase } from '@module/application/use-cases/delete-user.use-case';
import { GetUserUseCase } from '@module/application/use-cases/get-user.use-case';
import { ListUsersUseCase } from '@module/application/use-cases/list-users.use-case';
import { SaveUserUseCase } from '@module/application/use-cases/save-user.use-case';
import { NotificationPort, NOTIFICATION_PORT } from '@module/application/ports/notification.port';
import { UserDomainService } from '@module/domain/entities/user-domain.service';
import { User } from '@module/domain/entities/user.entity';
import {
  InMemoryUserRepository,
  USER_REPOSITORY,
  UserRepository,
} from '@module/domain/repositories/user.repository';
import { HttpUserRepository } from './http-user.repository';

export interface UsersInfrastructureOptions {
  readonly useInMemory?: boolean;
  readonly apiBaseUrl?: string;
}

export const USERS_API_BASE_URL = new InjectionToken<string>('USERS_API_BASE_URL');

const SEED_USERS = [
  User.reconstitute('1', 'Alice Admin', 'alice@company.com', 'admin'),
  User.reconstitute('2', 'Eve Editor', 'eve@company.com', 'editor'),
  User.reconstitute('3', 'Victor Viewer', 'victor@company.com', 'viewer'),
];

export class ConsoleNotificationAdapter implements NotificationPort {
  notify(message: string): Promise<void> {
    console.info(`[users] ${message}`);
    return Promise.resolve();
  }
}

function createUserRepository(
  useInMemory: boolean,
  http: HttpClient,
  apiBaseUrl: string,
): UserRepository {
  return useInMemory ? new InMemoryUserRepository(SEED_USERS) : new HttpUserRepository(http, apiBaseUrl);
}

export function provideUsersInfrastructure(
  options: UsersInfrastructureOptions = {},
): EnvironmentProviders {
  const useInMemory = options.useInMemory ?? false;
  const apiBaseUrl = options.apiBaseUrl ?? 'https://dummyjson.com';

  return makeEnvironmentProviders([
    UserDomainService,
    {
      provide: USERS_API_BASE_URL,
      useValue: apiBaseUrl,
    },
    {
      provide: USER_REPOSITORY,
      useFactory: (http: HttpClient, baseUrl: string) => createUserRepository(useInMemory, http, baseUrl),
      deps: [HTTP_CLIENT, USERS_API_BASE_URL],
    },
    {
      provide: ListUsersUseCase,
      useFactory: (repository: UserRepository) => new ListUsersUseCase(repository),
      deps: [USER_REPOSITORY],
    },
    {
      provide: GetUserUseCase,
      useFactory: (repository: UserRepository) => new GetUserUseCase(repository),
      deps: [USER_REPOSITORY],
    },
    {
      provide: SaveUserUseCase,
      useFactory: (repository: UserRepository, domainService: UserDomainService) =>
        new SaveUserUseCase(repository, domainService),
      deps: [USER_REPOSITORY, UserDomainService],
    },
    {
      provide: DeleteUserUseCase,
      useFactory: (repository: UserRepository) => new DeleteUserUseCase(repository),
      deps: [USER_REPOSITORY],
    },
    {
      provide: NOTIFICATION_PORT,
      useClass: ConsoleNotificationAdapter,
    },
  ]);
}
