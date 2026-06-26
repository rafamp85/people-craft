import { User } from '@users/domain/entities/user.entity';
import { InMemoryUserRepository } from '@users/domain/repositories/user.repository';
import { SaveUserUseCase } from '@users/application/use-cases/save-user.use-case';

describe('SaveUserUseCase', () => {
  it('creates a new user', async () => {
    const repository = new InMemoryUserRepository();
    const useCase = new SaveUserUseCase(repository);

    await useCase.execute({
      id: null,
      name: 'New User',
      email: 'new@company.com',
      role: 'editor',
    });

    const users = await repository.findAll();
    expect(users).toHaveLength(1);
    expect(users[0].email).toBe('new@company.com');
  });

  it('updates an existing user', async () => {
    const repository = new InMemoryUserRepository([
      User.reconstitute('1', 'Alice', 'alice@company.com', 'admin'),
    ]);
    const useCase = new SaveUserUseCase(repository);

    await useCase.execute({
      id: '1',
      name: 'Alice Admin',
      email: 'alice.admin@company.com',
      role: 'admin',
    });

    const user = await repository.findById('1');
    expect(user?.name).toBe('Alice Admin');
    expect(user?.email).toBe('alice.admin@company.com');
  });

  it('rejects duplicate emails on create', async () => {
    const repository = new InMemoryUserRepository([
      User.reconstitute('1', 'Alice', 'alice@company.com', 'admin'),
    ]);
    const useCase = new SaveUserUseCase(repository);

    await expect(
      useCase.execute({
        id: null,
        name: 'Bob',
        email: 'alice@company.com',
        role: 'viewer',
      }),
    ).rejects.toThrow('Email is already in use');
  });
});
