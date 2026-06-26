import { EnvironmentProviders, InjectionToken, makeEnvironmentProviders } from '@angular/core';
import { HttpClient, HTTP_CLIENT } from '@shared/infrastructure/http/http-client.port';

import { GetPeopleUseCase } from '../application/use-cases/get-people.use-case';
import { NotificationPort, NOTIFICATION_PORT } from '../application/ports/notification.port';
import { Person } from '../domain/entities/person.entity';
import {
  InMemoryPersonRepository,
  PERSON_REPOSITORY,
  PersonRepository,
} from '../domain/repositories/person.repository';
import { PersonDomainService } from '../domain/services/person-domain.service';
import { HttpPersonRepository } from './adapters/http-person.repository';

export interface PeopleInfrastructureOptions {
  readonly useInMemory?: boolean;
  readonly apiBaseUrl?: string;
}

export const PEOPLE_API_BASE_URL = new InjectionToken<string>('PEOPLE_API_BASE_URL');

const SEED_PEOPLE = [
  Person.reconstitute('1', 'Ada Lovelace', 'ada@company.com'),
  Person.reconstitute('2', 'Grace Hopper', 'grace@company.com'),
  Person.reconstitute('3', 'Alan Turing', 'alan@example.com'),
];

export class ConsoleNotificationAdapter implements NotificationPort {
  notify(message: string): Promise<void> {
    console.info(`[people] ${message}`);
    return Promise.resolve();
  }
}

function createPersonRepository(
  useInMemory: boolean,
  http: HttpClient,
  apiBaseUrl: string,
): PersonRepository {
  return useInMemory ? new InMemoryPersonRepository(SEED_PEOPLE) : new HttpPersonRepository(http, apiBaseUrl);
}

export function providePeopleInfrastructure(
  options: PeopleInfrastructureOptions = {},
): EnvironmentProviders {
  const useInMemory = options.useInMemory ?? true;
  const apiBaseUrl = options.apiBaseUrl ?? '/api';

  return makeEnvironmentProviders([
    PersonDomainService,
    {
      provide: PEOPLE_API_BASE_URL,
      useValue: apiBaseUrl,
    },
    {
      provide: PERSON_REPOSITORY,
      useFactory: (http: HttpClient, baseUrl: string) =>
        createPersonRepository(useInMemory, http, baseUrl),
      deps: [HTTP_CLIENT, PEOPLE_API_BASE_URL],
    },
    {
      provide: GetPeopleUseCase,
      useFactory: (repository: PersonRepository, domainService: PersonDomainService) =>
        new GetPeopleUseCase(repository, domainService),
      deps: [PERSON_REPOSITORY, PersonDomainService],
    },
    {
      provide: NOTIFICATION_PORT,
      useClass: ConsoleNotificationAdapter,
    },
  ]);
}
