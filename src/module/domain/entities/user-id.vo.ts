export class UserId {
  private constructor(readonly value: string) {}

  static create(value: string): UserId {
    const normalized = value.trim();

    if (!normalized) {
      throw new Error('UserId cannot be empty');
    }

    return new UserId(normalized);
  }

  equals(other: UserId): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
