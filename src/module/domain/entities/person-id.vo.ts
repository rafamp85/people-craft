export class PersonId {
  private constructor(readonly value: string) {}

  static create(value: string): PersonId {
    const normalized = value.trim();

    if (!normalized) {
      throw new Error('PersonId cannot be empty');
    }

    return new PersonId(normalized);
  }

  equals(other: PersonId): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
