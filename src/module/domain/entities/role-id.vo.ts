export class RoleId {
  private constructor(readonly value: string) {}

  static create(value: string): RoleId {
    const normalized = value.trim().toLowerCase();

    if (!normalized) {
      throw new Error('RoleId cannot be empty');
    }

    return new RoleId(normalized);
  }

  equals(other: RoleId): boolean {
    return this.value === other.value;
  }
}
