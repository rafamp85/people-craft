import { RoleListItemDto } from '../dtos/role.dto';
import { RoleRepository } from '../../domain/repositories/role.repository';

export class ListRolesUseCase {
  constructor(private readonly repository: RoleRepository) {}

  async execute(): Promise<RoleListItemDto[]> {
    const roles = await this.repository.findAll();

    return roles.map((role) => ({
      id: role.id.value,
      name: role.name,
      description: role.description,
    }));
  }
}
