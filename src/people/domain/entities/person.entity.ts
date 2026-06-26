import { PersonId } from '../value-objects/person-id.vo';

export interface PersonProps {
  readonly id: PersonId;
  readonly name: string;
  readonly email: string;
}

export class Person {
  private constructor(
    readonly id: PersonId,
    readonly name: string,
    readonly email: string,
  ) {}

  static create(props: PersonProps): Person {
    return new Person(props.id, props.name.trim(), props.email.trim().toLowerCase());
  }

  static reconstitute(id: string, name: string, email: string): Person {
    return Person.create({
      id: PersonId.create(id),
      name,
      email,
    });
  }

  withName(name: string): Person {
    return Person.create({ id: this.id, name, email: this.email });
  }
}
