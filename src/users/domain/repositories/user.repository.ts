import { InjectionToken } from '@angular/core';

import { User } from '../entities/user.entity';

export interface UserRepository {
  findAll(): Promise<User[]>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(user: User): Promise<User>;
  update(user: User): Promise<void>;
  delete(id: string): Promise<void>;
}

export const USER_REPOSITORY = new InjectionToken<UserRepository>('USER_REPOSITORY');

export class InMemoryUserRepository implements UserRepository {
  private readonly store = new Map<string, User>();

  constructor(seed: User[] = []) {
    for (const user of seed) {
      this.store.set(user.id.value, user);
    }
  }

  findAll(): Promise<User[]> {
    return Promise.resolve(
      [...this.store.values()].sort((left, right) => left.name.localeCompare(right.name)),
    );
  }

  findById(id: string): Promise<User | null> {
    return Promise.resolve(this.store.get(id) ?? null);
  }

  findByEmail(email: string): Promise<User | null> {
    const normalizedEmail = email.trim().toLowerCase();

    for (const user of this.store.values()) {
      if (user.email === normalizedEmail) {
        return Promise.resolve(user);
      }
    }

    return Promise.resolve(null);
  }

  create(user: User): Promise<User> {
    this.store.set(user.id.value, user);
    return Promise.resolve(user);
  }

  update(user: User): Promise<void> {
    this.store.set(user.id.value, user);
    return Promise.resolve();
  }

  delete(id: string): Promise<void> {
    this.store.delete(id);
    return Promise.resolve();
  }
}
