import { inject, Service, signal } from '@angular/core';

import { PersonDto } from '../../../application/dtos/person.dto';
import { NOTIFICATION_PORT } from '../../../application/ports/notification.port';
import { GetPeopleUseCase } from '../../../application/use-cases/get-people.use-case';

@Service()
export class PeopleListPresenter {
  private readonly getPeople = inject(GetPeopleUseCase);
  private readonly notifications = inject(NOTIFICATION_PORT);

  readonly people = signal<PersonDto[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  async load(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const people = await this.getPeople.execute();
      this.people.set(people);
      await this.notifications.notify(`Loaded ${people.length} people`);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load people';
      this.error.set(message);
    } finally {
      this.loading.set(false);
    }
  }
}
