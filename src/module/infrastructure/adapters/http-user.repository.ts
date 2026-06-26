import { HttpClient } from '@module/infrastructure/adapters/http/http-client.port';

import { User } from '@module/domain/entities/user.entity';
import { UserRepository } from '@module/domain/repositories/user.repository';
import {
  DummyJsonUser,
  DummyJsonUsersResponse,
  toCreatePayload,
  toDomainUser,
  toUpdatePayload,
} from './dummy-json-user.mapper';

export class HttpUserRepository implements UserRepository {
  constructor(
    private readonly http: HttpClient,
    private readonly baseUrl: string,
  ) {}

  findAll(): Promise<User[]> {
    return this.http
      .get<DummyJsonUsersResponse>(`${this.baseUrl}/users?limit=100`)
      .then((response) => response.users.map(toDomainUser));
  }

  async findById(id: string): Promise<User | null> {
    try {
      const item = await this.http.get<DummyJsonUser>(`${this.baseUrl}/users/${id}`);
      return toDomainUser(item);
    } catch {
      return null;
    }
  }

  async findByEmail(email: string): Promise<User | null> {
    const users = await this.findAll();
    const normalizedEmail = email.trim().toLowerCase();
    return users.find((user) => user.email === normalizedEmail) ?? null;
  }

  async create(user: User): Promise<User> {
    const created = await this.http.post<DummyJsonUser>(
      `${this.baseUrl}/users/add`,
      toCreatePayload(user),
    );

    return toDomainUser(created);
  }

  update(user: User): Promise<void> {
    return this.http
      .put<DummyJsonUser>(`${this.baseUrl}/users/${user.id.value}`, toUpdatePayload(user))
      .then(() => undefined);
  }

  delete(id: string): Promise<void> {
    return this.http.delete<void>(`${this.baseUrl}/users/${id}`);
  }
}
