import { HttpClient } from '@shared/infrastructure/http/http-client.port';

import { Person } from '../../domain/entities/person.entity';
import { PersonRepository } from '../../domain/repositories/person.repository';

interface PersonApiResponse {
  readonly id: string;
  readonly name: string;
  readonly email: string;
}

export class HttpPersonRepository implements PersonRepository {
  constructor(
    private readonly http: HttpClient,
    private readonly baseUrl: string,
  ) {}

  findAll(): Promise<Person[]> {
    return this.http
      .get<PersonApiResponse[]>(`${this.baseUrl}/people`)
      .then((items) => items.map((item) => Person.reconstitute(item.id, item.name, item.email)));
  }

  async findById(id: string): Promise<Person | null> {
    try {
      const item = await this.http.get<PersonApiResponse>(`${this.baseUrl}/people/${id}`);
      return Person.reconstitute(item.id, item.name, item.email);
    } catch {
      return null;
    }
  }

  save(person: Person): Promise<void> {
    return this.http.post<void>(`${this.baseUrl}/people`, {
      id: person.id.value,
      name: person.name,
      email: person.email,
    });
  }
}
