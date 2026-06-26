import { User } from '@users/domain/entities/user.entity';
import { InMemoryUserRepository } from '@users/domain/repositories/user.repository';
import { DeleteUserUseCase } from '@users/application/use-cases/delete-user.use-case';

describe('DeleteUserUseCase', () => {
  it('deletes an existing user', async () => {
    const repository = new InMemoryUserRepository([
      User.reconstitute('1', 'Alice', 'alice@company.com', 'admin'),
    ]);
    const useCase = new DeleteUserUseCase(repository);

    await useCase.execute('1');

    expect(await repository.findById('1')).toBeNull();
  });

  it('throws when user does not exist', async () => {
    const repository = new InMemoryUserRepository();
    const useCase = new DeleteUserUseCase(repository);

    await expect(useCase.execute('missing')).rejects.toThrow('User not found');
  });
});
