import { UserId } from '../value-objects/user-id.vo';
import { UserRole } from '../value-objects/user-role.vo';

export interface UserProps {
  readonly id: UserId;
  readonly name: string;
  readonly email: string;
  readonly role: UserRole;
}

export class User {
  private constructor(
    readonly id: UserId,
    readonly name: string,
    readonly email: string,
    readonly role: UserRole,
  ) {}

  static create(props: UserProps): User {
    const name = props.name.trim();

    if (name.length < 2) {
      throw new Error('User name must be at least 2 characters');
    }

    return new User(props.id, name, props.email.trim().toLowerCase(), props.role);
  }

  static reconstitute(id: string, name: string, email: string, role: string): User {
    return User.create({
      id: UserId.create(id),
      name,
      email,
      role: UserRole.create(role),
    });
  }

  update(details: { name: string; email: string; role: UserRole }): User {
    return User.create({
      id: this.id,
      name: details.name,
      email: details.email,
      role: details.role,
    });
  }
}
