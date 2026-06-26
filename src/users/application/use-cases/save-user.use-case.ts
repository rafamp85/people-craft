import { SaveUserInput } from '../dtos/user.dto';
import { User } from '../../domain/entities/user.entity';
import { UserRepository } from '../../domain/repositories/user.repository';
import { UserDomainService } from '../../domain/services/user-domain.service';
import { UserId } from '../../domain/value-objects/user-id.vo';
import { UserRole } from '../../domain/value-objects/user-role.vo';

export class SaveUserUseCase {
  constructor(
    private readonly repository: UserRepository,
    private readonly domainService: UserDomainService = new UserDomainService(),
  ) {}

  async execute(input: SaveUserInput): Promise<void> {
    if (!this.domainService.isValidEmail(input.email)) {
      throw new Error('Enter a valid email address');
    }

    const role = UserRole.create(input.role);
    const duplicate = await this.repository.findByEmail(input.email);

    if (input.id) {
      if (duplicate && duplicate.id.value !== input.id) {
        throw new Error('Email is already in use');
      }

      const existing = await this.repository.findById(input.id);

      if (!existing) {
        throw new Error('User not found');
      }

      const updated = existing.update({
        name: input.name,
        email: input.email,
        role,
      });

      await this.repository.update(updated);
      return;
    }

    if (duplicate) {
      throw new Error('Email is already in use');
    }

    const user = User.create({
      id: UserId.create(this.domainService.generateId()),
      name: input.name,
      email: input.email,
      role,
    });

    await this.repository.create(user);
  }
}
