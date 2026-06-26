import { Person } from '../entities/person.entity';

export class PersonDomainService {
  isCorporateEmail(email: string): boolean {
    return email.endsWith('@company.com');
  }

  canBePromoted(person: Person): boolean {
    return person.name.length >= 3 && this.isCorporateEmail(person.email);
  }
}
