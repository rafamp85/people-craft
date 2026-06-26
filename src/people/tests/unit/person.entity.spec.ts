import { Person } from '@people/domain/entities/person.entity';
import { PersonId } from '@people/domain/value-objects/person-id.vo';

describe('Person', () => {
  it('normalizes email to lowercase', () => {
    const person = Person.create({
      id: PersonId.create('1'),
      name: 'Ada Lovelace',
      email: 'ADA@COMPANY.COM',
    });

    expect(person.email).toBe('ada@company.com');
  });

  it('creates a new instance when name changes', () => {
    const original = Person.reconstitute('1', 'Ada', 'ada@company.com');
    const updated = original.withName('Augusta Ada');

    expect(updated.name).toBe('Augusta Ada');
    expect(original.name).toBe('Ada');
  });
});
