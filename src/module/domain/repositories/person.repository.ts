import { InjectionToken } from '@angular/core';

import { Person } from '../entities/person.entity';

export interface PersonRepository {
  findAll(): Promise<Person[]>;
  findById(id: string): Promise<Person | null>;
  save(person: Person): Promise<void>;
}

export const PERSON_REPOSITORY = new InjectionToken<PersonRepository>('PERSON_REPOSITORY');

export class InMemoryPersonRepository implements PersonRepository {
  private readonly store = new Map<string, Person>();

  constructor(seed: Person[] = []) {
    for (const person of seed) {
      this.store.set(person.id.value, person);
    }
  }

  findAll(): Promise<Person[]> {
    return Promise.resolve([...this.store.values()]);
  }

  findById(id: string): Promise<Person | null> {
    return Promise.resolve(this.store.get(id) ?? null);
  }

  save(person: Person): Promise<void> {
    this.store.set(person.id.value, person);
    return Promise.resolve();
  }
}
