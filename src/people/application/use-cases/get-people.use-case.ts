import { Person } from '../../domain/entities/person.entity';
import { PersonDomainService } from '../../domain/services/person-domain.service';
import { PersonRepository } from '../../domain/repositories/person.repository';
import { PersonDto } from '../dtos/person.dto';

export class GetPeopleUseCase {
  constructor(
    private readonly repository: PersonRepository,
    private readonly domainService: PersonDomainService = new PersonDomainService(),
  ) {}

  async execute(): Promise<PersonDto[]> {
    const people = await this.repository.findAll();

    return people.map((person) => this.toDto(person));
  }

  private toDto(person: Person): PersonDto {
    return {
      id: person.id.value,
      name: person.name,
      email: person.email,
      canBePromoted: this.domainService.canBePromoted(person),
    };
  }
}
