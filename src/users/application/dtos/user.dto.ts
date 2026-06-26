import { UserRoleValue } from '../../domain/value-objects/user-role.vo';

export interface UserListItemDto {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly role: UserRoleValue;
}

export interface UserFormDto {
  readonly id: string | null;
  readonly name: string;
  readonly email: string;
  readonly role: UserRoleValue;
}

export interface SaveUserInput {
  readonly id: string | null;
  readonly name: string;
  readonly email: string;
  readonly role: UserRoleValue;
}
