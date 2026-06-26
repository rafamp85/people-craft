import { UserRepository } from '../../domain/repositories/user.repository';

export class DeleteUserUseCase {
  constructor(private readonly repository: UserRepository) {}

  async execute(id: string): Promise<void> {
    const existing = await this.repository.findById(id);

    if (!existing) {
      throw new Error('User not found');
    }

    await this.repository.delete(id);
  }
}
