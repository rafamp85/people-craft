import { User } from '@users/domain/entities/user.entity';
import { InMemoryUserRepository } from '@users/domain/repositories/user.repository';
import { ListUsersUseCase } from '@users/application/use-cases/list-users.use-case';

describe('ListUsersUseCase', () => {
  it('returns users sorted by name', async () => {
    const repository = new InMemoryUserRepository([
      User.reconstitute('2', 'Zoe', 'zoe@company.com', 'viewer'),
      User.reconstitute('1', 'Alice', 'alice@company.com', 'admin'),
    ]);
    const useCase = new ListUsersUseCase(repository);

    const users = await useCase.execute();

    expect(users.map((user) => user.name)).toEqual(['Alice', 'Zoe']);
  });
});
