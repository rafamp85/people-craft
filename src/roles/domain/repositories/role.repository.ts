import { InjectionToken } from '@angular/core';

import { Role } from '../entities/role.entity';

export interface RoleRepository {
  findAll(): Promise<Role[]>;
  findById(id: string): Promise<Role | null>;
  delete(id: string): Promise<void>;
}

export const ROLE_REPOSITORY = new InjectionToken<RoleRepository>('ROLE_REPOSITORY');

export class InMemoryRoleRepository implements RoleRepository {
  private readonly store = new Map<string, Role>();

  constructor(seed: Role[] = []) {
    for (const role of seed) {
      this.store.set(role.id.value, role);
    }
  }

  findAll(): Promise<Role[]> {
    return Promise.resolve(
      [...this.store.values()].sort((left, right) => left.name.localeCompare(right.name)),
    );
  }

  findById(id: string): Promise<Role | null> {
    return Promise.resolve(this.store.get(id) ?? null);
  }

  delete(id: string): Promise<void> {
    this.store.delete(id);
    return Promise.resolve();
  }
}
