import { HttpPersonRepository } from '@people/infrastructure/adapters/http-person.repository';
import { HttpClient } from '@shared/infrastructure/http/http-client.port';

describe('HttpPersonRepository (integration)', () => {
  it('maps API responses into domain entities', async () => {
    const http: HttpClient = {
      get: vi.fn().mockResolvedValue([
        { id: '10', name: 'Grace Hopper', email: 'grace@company.com' },
      ]),
      post: vi.fn(),
      put: vi.fn(),
      delete: vi.fn(),
    };

    const repository = new HttpPersonRepository(http, 'https://api.test');
    const people = await repository.findAll();

    expect(http.get).toHaveBeenCalledWith('https://api.test/people');
    expect(people).toHaveLength(1);
    expect(people[0].name).toBe('Grace Hopper');
    expect(people[0].email).toBe('grace@company.com');
  });
});
