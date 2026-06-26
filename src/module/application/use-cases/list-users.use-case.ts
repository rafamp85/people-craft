import { UserListItemDto } from '../dtos/user.dto';
import { UserRepository } from '../../domain/repositories/user.repository';

export class ListUsersUseCase {
  constructor(private readonly repository: UserRepository) {}

  async execute(): Promise<UserListItemDto[]> {
    const users = await this.repository.findAll();

    return users.map((user) => ({
      id: user.id.value,
      name: user.name,
      email: user.email,
      role: user.role.value,
    }));
  }
}
