export const USER_ROLES = ['admin', 'editor', 'viewer'] as const;

export type UserRoleValue = (typeof USER_ROLES)[number];

export const USER_ROLE_OPTIONS: ReadonlyArray<{ readonly value: UserRoleValue; readonly label: string }> = [
  { value: 'admin', label: 'Administrator' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
];

export class UserRole {
  private constructor(readonly value: UserRoleValue) {}

  static create(value: string): UserRole {
    const normalized = value.trim().toLowerCase();

    if (!USER_ROLES.includes(normalized as UserRoleValue)) {
      throw new Error(`Invalid user role: ${value}`);
    }

    return new UserRole(normalized as UserRoleValue);
  }

  equals(other: UserRole): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
