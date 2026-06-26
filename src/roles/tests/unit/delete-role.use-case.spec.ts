import { Role } from '@roles/domain/entities/role.entity';
import { InMemoryRoleRepository } from '@roles/domain/repositories/role.repository';
import { DeleteRoleUseCase } from '@roles/application/use-cases/delete-role.use-case';

describe('DeleteRoleUseCase', () => {
  it('deletes an existing role', async () => {
    const repository = new InMemoryRoleRepository([
      Role.reconstitute('admin', 'Administrator', 'Full access'),
    ]);
    const useCase = new DeleteRoleUseCase(repository);

    await useCase.execute('admin');

    expect(await repository.findById('admin')).toBeNull();
  });
});
