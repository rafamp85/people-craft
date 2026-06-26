import { User } from '../../domain/entities/user.entity';
import { UserRole, UserRoleValue } from '../../domain/value-objects/user-role.vo';

export interface DummyJsonCompany {
  readonly department?: string;
  readonly name?: string;
  readonly title?: string;
}

export interface DummyJsonUser {
  readonly id: number;
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly company?: DummyJsonCompany;
}

export interface DummyJsonUsersResponse {
  readonly users: DummyJsonUser[];
  readonly total: number;
  readonly skip: number;
  readonly limit: number;
}

export interface DummyJsonCreateUserPayload {
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly company: {
    readonly department: UserRoleValue;
  };
}

export interface DummyJsonUpdateUserPayload {
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly company: {
    readonly department: UserRoleValue;
  };
}

const DEFAULT_ROLE: UserRoleValue = 'viewer';

export function splitFullName(name: string): { firstName: string; lastName: string } {
  const parts = name.trim().split(/\s+/);

  if (parts.length === 0 || parts[0] === '') {
    throw new Error('User name cannot be empty');
  }

  if (parts.length === 1) {
    return { firstName: parts[0], lastName: parts[0] };
  }

  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(' '),
  };
}

export function joinFullName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`.trim();
}

function parseRole(department?: string): UserRoleValue {
  if (!department) {
    return DEFAULT_ROLE;
  }

  try {
    return UserRole.create(department).value;
  } catch {
    return DEFAULT_ROLE;
  }
}

export function toDomainUser(apiUser: DummyJsonUser): User {
  return User.reconstitute(
    String(apiUser.id),
    joinFullName(apiUser.firstName, apiUser.lastName),
    apiUser.email,
    parseRole(apiUser.company?.department),
  );
}

export function toCreatePayload(user: User): DummyJsonCreateUserPayload {
  const { firstName, lastName } = splitFullName(user.name);

  return {
    firstName,
    lastName,
    email: user.email,
    company: {
      department: user.role.value,
    },
  };
}

export function toUpdatePayload(user: User): DummyJsonUpdateUserPayload {
  return toCreatePayload(user);
}
