import { RoleId } from '../value-objects/role-id.vo';

export interface RoleProps {
  readonly id: RoleId;
  readonly name: string;
  readonly description: string;
}

export class Role {
  private constructor(
    readonly id: RoleId,
    readonly name: string,
    readonly description: string,
  ) {}

  static create(props: RoleProps): Role {
    const name = props.name.trim();

    if (name.length < 2) {
      throw new Error('Role name must be at least 2 characters');
    }

    return new Role(props.id, name, props.description.trim());
  }

  static reconstitute(id: string, name: string, description: string): Role {
    return Role.create({
      id: RoleId.create(id),
      name,
      description,
    });
  }
}
