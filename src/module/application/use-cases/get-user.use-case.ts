import { UserFormDto } from '../dtos/user.dto';
import { UserRepository } from '../../domain/repositories/user.repository';

export class GetUserUseCase {
  constructor(private readonly repository: UserRepository) {}

  async execute(id: string): Promise<UserFormDto | null> {
    const user = await this.repository.findById(id);

    if (!user) {
      return null;
    }

    return {
      id: user.id.value,
      name: user.name,
      email: user.email,
      role: user.role.value,
    };
  }
}
