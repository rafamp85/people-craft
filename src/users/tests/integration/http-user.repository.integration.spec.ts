import { HttpUserRepository } from '@users/infrastructure/adapters/http-user.repository';
import { User } from '@users/domain/entities/user.entity';
import { HttpClient } from '@shared/infrastructure/http/http-client.port';

describe('HttpUserRepository (integration)', () => {
  it('loads users from the DummyJSON list endpoint', async () => {
    const http: HttpClient = {
      get: vi.fn().mockResolvedValue({
        users: [
          {
            id: 1,
            firstName: 'Emily',
            lastName: 'Johnson',
            email: 'emily.johnson@x.dummyjson.com',
            company: { department: 'viewer' },
          },
        ],
        total: 1,
        skip: 0,
        limit: 100,
      }),
      post: vi.fn(),
      put: vi.fn(),
      delete: vi.fn(),
    };

    const repository = new HttpUserRepository(http, 'https://dummyjson.com');
    const users = await repository.findAll();

    expect(http.get).toHaveBeenCalledWith('https://dummyjson.com/users?limit=100');
    expect(users).toHaveLength(1);
    expect(users[0].name).toBe('Emily Johnson');
  });

  it('creates users through the DummyJSON add endpoint', async () => {
    const draft = User.reconstitute('temp', 'Muhammad Ovi', 'ovi@example.com', 'admin');
    const http: HttpClient = {
      get: vi.fn(),
      post: vi.fn().mockResolvedValue({
        id: 209,
        firstName: 'Muhammad',
        lastName: 'Ovi',
        email: 'ovi@example.com',
        company: { department: 'admin' },
      }),
      put: vi.fn(),
      delete: vi.fn(),
    };

    const repository = new HttpUserRepository(http, 'https://dummyjson.com');
    const created = await repository.create(draft);

    expect(http.post).toHaveBeenCalledWith('https://dummyjson.com/users/add', {
      firstName: 'Muhammad',
      lastName: 'Ovi',
      email: 'ovi@example.com',
      company: { department: 'admin' },
    });
    expect(created.id.value).toBe('209');
  });

  it('updates users through the DummyJSON put endpoint', async () => {
    const user = User.reconstitute('2', 'Michael Owais', 'michael@example.com', 'editor');
    const http: HttpClient = {
      get: vi.fn(),
      post: vi.fn(),
      put: vi.fn().mockResolvedValue({
        id: 2,
        firstName: 'Michael',
        lastName: 'Owais',
        email: 'michael@example.com',
        company: { department: 'editor' },
      }),
      delete: vi.fn(),
    };

    const repository = new HttpUserRepository(http, 'https://dummyjson.com');
    await repository.update(user);

    expect(http.put).toHaveBeenCalledWith('https://dummyjson.com/users/2', {
      firstName: 'Michael',
      lastName: 'Owais',
      email: 'michael@example.com',
      company: { department: 'editor' },
    });
  });

  it('deletes users through the DummyJSON delete endpoint', async () => {
    const http: HttpClient = {
      get: vi.fn(),
      post: vi.fn(),
      put: vi.fn(),
      delete: vi.fn().mockResolvedValue(undefined),
    };

    const repository = new HttpUserRepository(http, 'https://dummyjson.com');
    await repository.delete('1');

    expect(http.delete).toHaveBeenCalledWith('https://dummyjson.com/users/1');
  });
});
