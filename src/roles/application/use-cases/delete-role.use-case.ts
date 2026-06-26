import { RoleRepository } from '../../domain/repositories/role.repository';

export class DeleteRoleUseCase {
  constructor(private readonly repository: RoleRepository) {}

  async execute(id: string): Promise<void> {
    const existing = await this.repository.findById(id);

    if (!existing) {
      throw new Error('Role not found');
    }

    await this.repository.delete(id);
  }
}
