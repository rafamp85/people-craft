import { PersonId } from '@people/domain/value-objects/person-id.vo';

describe('PersonId', () => {
  it('creates a valid id', () => {
    const id = PersonId.create('person-1');
    expect(id.value).toBe('person-1');
  });

  it('rejects empty ids', () => {
    expect(() => PersonId.create('   ')).toThrow('PersonId cannot be empty');
  });

  it('compares equality by value', () => {
    const left = PersonId.create('abc');
    const right = PersonId.create('abc');
    expect(left.equals(right)).toBe(true);
  });
});
