import { GetPeopleUseCase } from '@people/application/use-cases/get-people.use-case';
import { Person } from '@people/domain/entities/person.entity';
import { InMemoryPersonRepository } from '@people/domain/repositories/person.repository';

describe('GetPeopleUseCase', () => {
  it('returns people mapped to DTOs with promotion flag', async () => {
    const repository = new InMemoryPersonRepository([
      Person.reconstitute('1', 'Ada Lovelace', 'ada@company.com'),
      Person.reconstitute('2', 'Alan Turing', 'alan@example.com'),
    ]);

    const useCase = new GetPeopleUseCase(repository);
    const result = await useCase.execute();

    expect(result).toHaveLength(2);
    expect(result[0]).toEqual({
      id: '1',
      name: 'Ada Lovelace',
      email: 'ada@company.com',
      canBePromoted: true,
    });
    expect(result[1].canBePromoted).toBe(false);
  });
});
